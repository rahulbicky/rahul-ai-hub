import type { ChatTurn } from "@/lib/ai/types";

export interface LLMStreamOptions {
  systemPrompt: string;
  messages: ChatTurn[];
  maxTokens?: number;
  temperature?: number;
  signal?: AbortSignal;
}

export interface LLMStreamChunk {
  content: string;
  finishReason?: string | null;
}

export class LLMProviderError extends Error {
  readonly code:
    | "not_configured"
    | "rate_limited"
    | "timeout"
    | "aborted"
    | "upstream_error";
  readonly status: number;

  constructor(
    message: string,
    code: LLMProviderError["code"],
    status = 502
  ) {
    super(message);
    this.name = "LLMProviderError";
    this.code = code;
    this.status = status;
  }
}

export interface LLMProvider {
  readonly name: string;
  isConfigured(): boolean;
  streamChat(options: LLMStreamOptions): AsyncIterable<LLMStreamChunk>;
}
