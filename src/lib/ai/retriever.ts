import { buildPortfolioKnowledgeBase } from "@/lib/ai/knowledge-base";
import type {
  ChatTurn,
  EmbeddingProvider,
  KnowledgeDocument,
  RetrievedDocument,
  Retriever,
} from "@/lib/ai/types";

const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "does",
  "for",
  "from",
  "has",
  "have",
  "he",
  "his",
  "how",
  "i",
  "in",
  "is",
  "it",
  "its",
  "me",
  "more",
  "of",
  "on",
  "or",
  "tell",
  "that",
  "the",
  "this",
  "to",
  "what",
  "where",
  "which",
  "who",
  "with",
  "you",
  "your",
]);

const FOLLOW_UP_HINT =
  /\b(it|its|that|this|they|them|their|more|else|details|explain|elaborate|stack|features)\b/i;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token));
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : Math.max(0, dot / denom);
}

/**
 * Optional OpenAI-compatible embedding provider activated only when EMBEDDING_API_KEY is set.
 */
export function createEnvEmbeddingProvider(): EmbeddingProvider | null {
  const apiKey = process.env.EMBEDDING_API_KEY;
  if (!apiKey) return null;

  const apiUrl =
    process.env.EMBEDDING_API_URL || "https://api.openai.com/v1/embeddings";
  const model = process.env.EMBEDDING_MODEL || "text-embedding-3-small";

  return {
    name: "openai-compatible-embeddings",
    async embed(texts: string[], signal?: AbortSignal): Promise<number[][]> {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ model, input: texts }),
        signal: signal
          ? AbortSignal.any([signal, AbortSignal.timeout(8000)])
          : AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        throw new Error(`Embedding API returned ${response.status}`);
      }

      const json = (await response.json()) as {
        data?: Array<{ embedding: number[] }>;
      };
      return (json.data ?? []).map((item) => item.embedding);
    },
  };
}

/**
 * Lightweight hybrid retriever combining weighted keyword matching and optional
 * semantic embedding similarity. Modular by design so a vector database can be
 * swapped in behind the Retriever interface if the knowledge base grows.
 */
export class HybridPortfolioRetriever implements Retriever {
  private readonly documents: KnowledgeDocument[];
  private readonly embeddingProvider: EmbeddingProvider | null;
  private cachedDocEmbeddings: number[][] | null = null;

  constructor(
    documents: KnowledgeDocument[] = buildPortfolioKnowledgeBase(),
    embeddingProvider: EmbeddingProvider | null = createEnvEmbeddingProvider()
  ) {
    this.documents = documents;
    this.embeddingProvider = embeddingProvider;
  }

  private buildContextualQuery(query: string, history: ChatTurn[]): string {
    const trimmed = query.trim();
    if (history.length === 0) return trimmed;

    const isShortOrFollowUp =
      trimmed.split(/\s+/).length <= 7 || FOLLOW_UP_HINT.test(trimmed);
    if (!isShortOrFollowUp) return trimmed;

    const recentContext = history
      .slice(-3)
      .map((turn) => turn.content)
      .join(" ");
    const contextTokens = tokenize(recentContext).slice(0, 10);
    return `${trimmed} ${contextTokens.join(" ")}`.trim();
  }

  private computeKeywordScore(
    doc: KnowledgeDocument,
    queryText: string,
    queryTokens: string[]
  ): number {
    if (queryTokens.length === 0) return 0;

    const titleLower = doc.title.toLowerCase();
    const titleTokens = new Set(tokenize(doc.title));
    const contentTokens = new Set(tokenize(doc.content));
    const keywordSet = new Set(doc.keywords.map((k) => k.toLowerCase()));

    let hits = 0;
    for (const token of queryTokens) {
      if (titleTokens.has(token)) {
        hits += 2.2;
      } else if (keywordSet.has(token)) {
        hits += 1.6;
      } else if (contentTokens.has(token)) {
        hits += 1.0;
      }
    }

    // Phrase boost for multi-word entity matches (e.g. "futurebox", "multi ai", "iiit lucknow")
    const normalizedQuery = queryText.toLowerCase();
    if (normalizedQuery.includes(titleLower)) {
      hits += 3.0;
    }

    // Normalize into [0, 1] range
    const maxPossible = queryTokens.length * 2.2 + 1;
    return Math.min(1, hits / maxPossible);
  }

  async retrieve(
    query: string,
    history: ChatTurn[] = [],
    topK = 4,
    signal?: AbortSignal
  ): Promise<RetrievedDocument[]> {
    const contextualQuery = this.buildContextualQuery(query, history);
    const queryTokens = tokenize(contextualQuery);

    let semanticScores: Array<number | null> = this.documents.map(() => null);

    if (this.embeddingProvider) {
      try {
        if (!this.cachedDocEmbeddings) {
          this.cachedDocEmbeddings = await this.embeddingProvider.embed(
            this.documents.map((d) => `${d.title}\n${d.content}`),
            signal
          );
        }
        const [queryEmbedding] = await this.embeddingProvider.embed(
          [contextualQuery],
          signal
        );
        if (queryEmbedding && this.cachedDocEmbeddings.length === this.documents.length) {
          semanticScores = this.cachedDocEmbeddings.map((docVec) =>
            cosineSimilarity(queryEmbedding, docVec)
          );
        }
      } catch {
        // Gracefully fall back to keyword retrieval if embedding provider fails
        semanticScores = this.documents.map(() => null);
      }
    }

    const scored: RetrievedDocument[] = this.documents.map((doc, index) => {
      const keywordScore = this.computeKeywordScore(
        doc,
        contextualQuery,
        queryTokens
      );
      const semanticScore = semanticScores[index];
      const combinedScore =
        semanticScore !== null
          ? 0.55 * semanticScore + 0.45 * keywordScore
          : keywordScore;

      return {
        document: doc,
        score: Number(combinedScore.toFixed(4)),
        keywordScore: Number(keywordScore.toFixed(4)),
        semanticScore:
          semanticScore !== null ? Number(semanticScore.toFixed(4)) : null,
      };
    });

    return scored
      .filter((item) => item.score >= 0.08)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}
