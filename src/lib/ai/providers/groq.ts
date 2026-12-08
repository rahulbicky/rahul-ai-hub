import {
  LLMProviderError,
  type LLMProvider,
  type LLMStreamChunk,
  type LLMStreamOptions,
} from "@/lib/ai/providers/types";

const GROQ_CHAT_COMPLETIONS_URL =
  "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
const REQUEST_TIMEOUT_MS = 30_000;

/**
 * Server-side Groq LLM provider using OpenAI-compatible SSE streaming.
 */
export class GroqProvider implements LLMProvider {
  readonly name = "groq";

  private getApiKey(): string | undefined {
    const key = process.env.GROQ_API_KEY?.trim();
    return key ? key : undefined;
  }

  private getModel(): string {
    const model = process.env.GROQ_MODEL?.trim();
    return model || DEFAULT_GROQ_MODEL;
  }

  isConfigured(): boolean {
    return Boolean(this.getApiKey());
  }

  async *streamChat(options: LLMStreamOptions): AsyncIterable<LLMStreamChunk> {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new LLMProviderError(
        "Groq API key is not configured.",
        "not_configured",
        503
      );
    }

    const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const combinedSignal = options.signal
      ? AbortSignal.any([options.signal, timeoutSignal])
      : timeoutSignal;

    let response: Response;
    try {
      response = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: this.getModel(),
          stream: true,
          max_tokens: options.maxTokens ?? 750,
          temperature: options.temperature ?? 0.3,
          messages: [
            { role: "system", content: options.systemPrompt },
            ...options.messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          ],
        }),
        signal: combinedSignal,
      });
    } catch (error) {
      if (options.signal?.aborted) {
        throw new LLMProviderError(
          "Request cancelled by client.",
          "aborted",
          499
        );
      }
      if (
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError")
      ) {
        throw new LLMProviderError("LLM request timed out.", "timeout", 504);
      }
      throw new LLMProviderError(
        "Unable to reach LLM provider.",
        "upstream_error",
        502
      );
    }

    if (!response.ok) {
      if (response.status === 429) {
        throw new LLMProviderError(
          "LLM provider rate limit exceeded.",
          "rate_limited",
          429
        );
      }
      throw new LLMProviderError(
        `LLM provider error (${response.status}).`,
        "upstream_error",
        502
      );
    }

    if (!response.body) {
      throw new LLMProviderError(
        "LLM provider returned an empty stream.",
        "upstream_error",
        502
      );
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line || !line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") return;

          try {
            const parsed = JSON.parse(payload) as {
              choices?: Array<{
                delta?: { content?: string };
                finish_reason?: string | null;
              }>;
            };
            const choice = parsed.choices?.[0];
            const delta = choice?.delta?.content ?? "";
            const finishReason = choice?.finish_reason ?? null;

            if (delta || finishReason) {
              yield { content: delta, finishReason };
            }
          } catch {
            // Ignore malformed or partial keep-alive lines
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
}
