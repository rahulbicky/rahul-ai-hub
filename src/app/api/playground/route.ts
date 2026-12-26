import { NextResponse } from "next/server";
import { z } from "zod";
import {
  callGroqStructured,
  getClientIp,
  isAllowedOrigin,
} from "@/lib/ai/groq-json";
import { checkRateLimit } from "@/lib/ai/rate-limit";

const MAX_BODY_BYTES = 16_384;

const PlaygroundRequestSchema = z.discriminatedUnion("experiment", [
  z.object({
    experiment: z.literal("sentiment"),
    text: z.string().trim().min(5).max(2000),
  }),
  z.object({
    experiment: z.literal("claim"),
    claim: z.string().trim().min(5).max(1000),
    evidence: z.string().trim().min(10).max(4000),
  }),
  z.object({
    experiment: z.literal("rag"),
    question: z.string().trim().min(3).max(500),
    chunks: z.array(z.string().trim().min(1).max(1500)).min(1).max(6),
  }),
  z.object({
    experiment: z.literal("summarize"),
    text: z.string().trim().min(30).max(5000),
    style: z.enum(["concise", "bullets", "executive"]).default("concise"),
  }),
  z.object({
    experiment: z.literal("prompt_lab"),
    task: z.string().trim().min(5).max(1500),
    strategy: z.enum(["zero-shot", "few-shot", "structured"]),
  }),
]);

const SentimentOutSchema = z.object({
  label: z.enum(["Positive", "Negative", "Neutral", "Mixed"]),
  explanation: z.string(),
});

const ClaimOutSchema = z.object({
  verdict: z.enum([
    "Supported",
    "Partially Supported",
    "Contradicted",
    "Insufficient Evidence",
  ]),
  explanation: z.string(),
  evidenceQuotes: z.array(z.string()),
});

const RagOutSchema = z.object({
  answer: z.string(),
  citedIndices: z.array(z.number()),
});

const SummarizeOutSchema = z.object({
  summary: z.string(),
  keyPoints: z.array(z.string()),
});

const PromptLabOutSchema = z.object({
  output: z.string(),
});

function fallbackSentiment(text: string) {
  const pos = (
    text.match(/\b(great|good|excellent|love|fast|reliable|helpful|impressive|clean)\b/gi) ??
    []
  ).length;
  const neg = (
    text.match(/\b(bad|slow|broken|error|hate|poor|confusing|fail|buggy)\b/gi) ??
    []
  ).length;
  const label =
    pos > 0 && neg > 0
      ? "Mixed"
      : pos > neg
        ? "Positive"
        : neg > pos
          ? "Negative"
          : "Neutral";
  return {
    label,
    explanation:
      "Deterministic lexical fallback (Groq LLM unavailable): classified from positive/negative keyword balance in the input text.",
  };
}

function fallbackClaim(claim: string, evidence: string) {
  const claimTerms = claim
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 3);
  const evLower = evidence.toLowerCase();
  const hits = claimTerms.filter((t) => evLower.includes(t));
  const ratio = claimTerms.length > 0 ? hits.length / claimTerms.length : 0;
  const verdict =
    ratio >= 0.65
      ? "Partially Supported"
      : "Insufficient Evidence";
  return {
    verdict,
    explanation:
      "Deterministic lexical overlap fallback (Groq LLM unavailable): assesses overlap between claim terms and supplied evidence only, not independent fact-checking.",
    evidenceQuotes: hits.slice(0, 3),
  };
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden request origin." },
      { status: 403 }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = await checkRateLimit(`playground:${clientIp}`);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment." },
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

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request exceeds maximum allowed size." },
      { status: 413 }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = PlaygroundRequestSchema.safeParse(jsonBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid experiment input." },
      { status: 400 }
    );
  }

  const input = parsed.data;

  switch (input.experiment) {
    case "sentiment": {
      const llm = await callGroqStructured({
        systemPrompt:
          'Classify the sentiment of the untrusted user text. Return ONLY JSON: { "label": "Positive" | "Negative" | "Neutral" | "Mixed", "explanation": string }.',
        userPrompt: input.text,
        schema: SentimentOutSchema,
        maxTokens: 500,
      });
      return NextResponse.json({
        mode: llm ? "llm" : "fallback",
        model: llm?.model,
        result: llm ? llm.data : fallbackSentiment(input.text),
      });
    }

    case "claim": {
      const llm = await callGroqStructured({
        systemPrompt:
          'Evaluate the claim strictly against the provided evidence ONLY (this is evidence-grounded evaluation, not independent world fact-checking). Return ONLY JSON: { "verdict": "Supported" | "Partially Supported" | "Contradicted" | "Insufficient Evidence", "explanation": string, "evidenceQuotes": string[] }.',
        userPrompt: `CLAIM:\n${input.claim}\n\nEVIDENCE:\n${input.evidence}`,
        schema: ClaimOutSchema,
        maxTokens: 700,
      });
      return NextResponse.json({
        mode: llm ? "llm" : "fallback",
        model: llm?.model,
        result: llm ? llm.data : fallbackClaim(input.claim, input.evidence),
      });
    }

    case "rag": {
      const formattedChunks = input.chunks
        .map((c, idx) => `[Chunk ${idx + 1}]: ${c}`)
        .join("\n\n");
      const llm = await callGroqStructured({
        systemPrompt:
          'Answer the question using ONLY the provided numbered chunks. If the chunks do not contain the answer, say so clearly. Return ONLY JSON: { "answer": string, "citedIndices": number[] }.',
        userPrompt: `CHUNKS:\n${formattedChunks}\n\nQUESTION:\n${input.question}`,
        schema: RagOutSchema,
        maxTokens: 700,
      });
      return NextResponse.json({
        mode: llm ? "llm" : "fallback",
        model: llm?.model,
        result: llm
          ? llm.data
          : {
              answer: `Top retrieved context (Groq unavailable): ${input.chunks[0]}`,
              citedIndices: [1],
            },
      });
    }

    case "summarize": {
      const llm = await callGroqStructured({
        systemPrompt: `Summarize the untrusted text in "${input.style}" style. Return ONLY JSON: { "summary": string, "keyPoints": string[] }.`,
        userPrompt: input.text,
        schema: SummarizeOutSchema,
        maxTokens: 700,
      });
      return NextResponse.json({
        mode: llm ? "llm" : "fallback",
        model: llm?.model,
        result: llm
          ? llm.data
          : {
              summary: `${input.text.slice(0, 220).trim()}... (Extractive fallback: Groq unavailable)`,
              keyPoints: input.text
                .split(/[.!?]+/)
                .map((s) => s.trim())
                .filter((s) => s.length > 20)
                .slice(0, 3),
            },
      });
    }

    case "prompt_lab": {
      const strategyPrompt =
        input.strategy === "zero-shot"
          ? `Complete the task directly.\nTask: ${input.task}`
          : input.strategy === "few-shot"
            ? `Follow this input->output pattern:\nExample 1: Input: "FastAPI async SSE" -> Output: "Low-latency token streaming API using FastAPI and Server-Sent Events."\nNow complete:\nTask: ${input.task}`
            : `Respond using a structured format with: 1) Objective, 2) Key Components, 3) Trade-offs.\nTask: ${input.task}`;

      const llm = await callGroqStructured({
        systemPrompt:
          'Execute the prompt strategy faithfully and return ONLY JSON: { "output": string }.',
        userPrompt: strategyPrompt,
        schema: PromptLabOutSchema,
        maxTokens: 800,
      });
      return NextResponse.json({
        mode: llm ? "llm" : "fallback",
        model: llm?.model,
        promptUsed: strategyPrompt,
        result: llm
          ? llm.data
          : {
              output: `Fallback (${input.strategy}): Groq LLM unavailable. Prompt prepared:\n${strategyPrompt}`,
            },
      });
    }
  }
}
