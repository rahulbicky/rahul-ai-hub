import type { RetrievedDocument } from "@/lib/ai/types";

/**
 * Builds an honest, structured knowledge-base fallback response when the LLM
 * provider is unavailable or unconfigured. Never simulates LLM generation.
 */
export function buildFallbackResponse(
  retrieved: RetrievedDocument[],
  reason: string
): string {
  const header = `> **AI generation is currently unavailable** (${reason}). Showing verified information directly from Rahul Kumar's portfolio knowledge base:`;

  if (retrieved.length === 0) {
    return `${header}\n\nNo specific portfolio section matched your question. You can ask about **Rahul Kumar's background**, **education (IIIT Lucknow)**, **technical skills**, **projects (FutureBox, Multi AI Research Assistant, ManasBot)**, **research interests**, or **contact details**.`;
  }

  const sections = retrieved.slice(0, 3).map(({ document }) => {
    const lines = document.content
      .split("\n")
      .map((line) => `- ${line}`)
      .join("\n");
    return `### ${document.title}\n${lines}`;
  });

  return `${header}\n\n${sections.join("\n\n")}`;
}
