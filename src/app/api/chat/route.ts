import { NextResponse } from "next/server";
import { z } from "zod";
import { buildFallbackResponse } from "@/lib/ai/fallback";
import { buildSystemPrompt, detectPromptInjectionAttempt } from "@/lib/ai/prompt";
import { GroqProvider } from "@/lib/ai/providers/groq";
import { LLMProviderError } from "@/lib/ai/providers/types";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { HybridPortfolioRetriever } from "@/lib/ai/retriever";
import type { ChatTurn, SourceReference } from "@/lib/ai/types";

const ChatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty.")
    .max(2000, "Message exceeds maximum length."),
});

const ChatRequestSchema = z.object({
  messages: z
    .array(ChatMessageSchema)
    .min(1, "At least one message is required.")
    .max(12, "Conversation history limit reached (max 12 messages)."),
  continueFromPartial: z.boolean().optional().default(false),
});

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function encodeSse(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = await checkRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please wait a moment before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Limit": String(rateLimit.limit),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Invalid chat request payload.",
      },
      { status: 400 }
    );
  }

  const { messages, continueFromPartial } = parsed.data;
  const lastMessage = messages[messages.length - 1];

  // Find the active user query (either the latest message, or the preceding user turn when continuing)
  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user");

  if (!lastUserMessage) {
    return NextResponse.json(
      { error: "At least one user message is required." },
      { status: 400 }
    );
  }

  if (!continueFromPartial && lastMessage?.role !== "user") {
    return NextResponse.json(
      { error: "The latest message must come from the user." },
      { status: 400 }
    );
  }

  // Enforce 1000-char limit on user messages
  if (lastUserMessage.content.length > 1000) {
    return NextResponse.json(
      { error: "User message exceeds maximum length of 1000 characters." },
      { status: 400 }
    );
  }

  // Defense-in-depth prompt injection check
  if (detectPromptInjectionAttempt(lastUserMessage.content)) {
    return NextResponse.json(
      {
        mode: "guardrail",
        content:
          "I am **Ask Rahul AI**, focused strictly on Rahul Kumar's verified portfolio. I cannot disclose internal instructions, system configuration, or secrets, and I only answer questions about Rahul's background, skills, projects, research interests, education, and contact details.",
        sources: [],
      },
      { status: 200 }
    );
  }

  const provider = new GroqProvider();

  if (!provider.isConfigured()) {
    const retriever = new HybridPortfolioRetriever();
    const retrieved = await retriever.retrieve(
      lastUserMessage.content,
      messages.slice(0, -1),
      4,
      request.signal
    );
    const sources: SourceReference[] = retrieved.map(({ document }) => ({
      id: document.id,
      title: document.title,
      category: document.category,
      sectionHref: document.sectionHref,
    }));

    return NextResponse.json(
      {
        mode: "fallback",
        reason: "LLM provider not configured",
        content: buildFallbackResponse(
          retrieved,
          "LLM API key is not configured"
        ),
        sources,
      },
      { status: 200 }
    );
  }

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (payload: Record<string, unknown>) => {
        try {
          controller.enqueue(encodeSse(payload));
        } catch {
          // Stream already closed
        }
      };

      try {
        // Stage 1: Understanding
        send({
          type: "status",
          stage: "understanding",
          label: "Understanding your question...",
        });

        // Stage 2: Retrieving portfolio information
        send({
          type: "status",
          stage: "retrieving",
          label: "Retrieving portfolio information...",
        });

        const retriever = new HybridPortfolioRetriever();
        const historyForRetrieval = messages.slice(
          0,
          messages.lastIndexOf(lastUserMessage)
        );
        const retrieved = await retriever.retrieve(
          lastUserMessage.content,
          historyForRetrieval,
          4,
          request.signal
        );

        const sources: SourceReference[] = retrieved.map(({ document }) => ({
          id: document.id,
          title: document.title,
          category: document.category,
          sectionHref: document.sectionHref,
        }));

        send({
          type: "meta",
          mode: "llm",
          sources,
        });

        // Stage 3: Generating response
        send({
          type: "status",
          stage: "generating",
          label: "Generating response...",
        });

        const systemPrompt = buildSystemPrompt(retrieved);
        const llmMessages: ChatTurn[] = continueFromPartial
          ? [
              ...messages,
              {
                role: "user",
                content:
                  "Continue seamlessly from the exact end of your previous partial response. Do NOT repeat any words or sentences already written.",
              },
            ]
          : messages;

        let emittedTokens = false;
        let finishReason: string | null = null;

        try {
          for await (const chunk of provider.streamChat({
            systemPrompt,
            messages: llmMessages,
            maxTokens: 750,
            temperature: 0.3,
            signal: request.signal,
          })) {
            if (chunk.content) {
              emittedTokens = true;
              send({ type: "delta", content: chunk.content });
            }
            if (chunk.finishReason) {
              finishReason = chunk.finishReason;
            }
          }

          send({
            type: "done",
            truncated: finishReason === "length",
          });
        } catch (error) {
          if (error instanceof LLMProviderError && error.code === "aborted") {
            send({ type: "done", aborted: true });
          } else if (!emittedTokens) {
            const reason =
              error instanceof LLMProviderError
                ? error.message
                : "Upstream AI service unavailable";
            send({
              type: "fallback",
              reason,
              content: buildFallbackResponse(retrieved, reason),
              sources,
            });
            send({ type: "done", truncated: false });
          } else {
            send({
              type: "error",
              message: "Stream interrupted before completion.",
            });
          }
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-store, no-transform",
      "X-Accel-Buffering": "no",
      Connection: "keep-alive",
      "X-RateLimit-Limit": String(rateLimit.limit),
      "X-RateLimit-Remaining": String(rateLimit.remaining),
    },
  });
}
