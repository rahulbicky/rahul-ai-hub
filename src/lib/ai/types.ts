export type KnowledgeCategory =
  | "about"
  | "education"
  | "skills"
  | "projects"
  | "research"
  | "contact";

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: KnowledgeCategory;
  sectionHref: string;
  keywords: string[];
  content: string;
}

export interface RetrievedDocument {
  document: KnowledgeDocument;
  score: number;
  keywordScore: number;
  semanticScore: number | null;
}

export interface SourceReference {
  id: string;
  title: string;
  category: KnowledgeCategory;
  sectionHref: string;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface EmbeddingProvider {
  readonly name: string;
  embed(texts: string[], signal?: AbortSignal): Promise<number[][]>;
}

export interface Retriever {
  retrieve(
    query: string,
    history?: ChatTurn[],
    topK?: number,
    signal?: AbortSignal
  ): Promise<RetrievedDocument[]>;
}
