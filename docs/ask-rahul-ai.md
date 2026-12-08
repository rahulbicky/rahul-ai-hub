# Ask Rahul AI — Architecture & Documentation

**Ask Rahul AI** is a recruiter-facing, RAG-powered portfolio assistant embedded in Rahul Kumar's Next.js portfolio. It answers questions strictly from verified portfolio data using a modular retrieval pipeline, server-side Groq LLM streaming, hardened guardrails, and an honest knowledge-base fallback.

---

## 1. Architecture Diagram

```mermaid
flowchart TD
    User["Recruiter / Visitor (AskRahulAI Chat UI)"] -->|"POST /api/chat (messages[])"| API["Next.js API Route (/api/chat)"]
    API --> RateLimit["Rate Limiter (Upstash Redis or In-Memory)"]
    RateLimit -->|"429 Too Many Requests"| User
    RateLimit -->|"Allowed"| Zod["Zod Schema Validation (Length & History Cap)"]
    Zod -->|"400 Bad Request"| User
    Zod -->|"Valid"| Guardrail["Prompt Injection Check"]
    Guardrail -->|"Injection Detected"| SafeRefusal["200 Guardrail Refusal"]
    Guardrail -->|"Clean"| Retriever["HybridPortfolioRetriever (Keyword + Optional Semantic)"]
    KB["Verified Portfolio Configs (src/data/*)"] --> Retriever
    Retriever -->|"Top-K Docs + Sources"| ProviderCheck{"GROQ_API_KEY Configured?"}
    ProviderCheck -->|"No"| Fallback["Knowledge-Base Fallback (Never Simulates LLM)"]
    ProviderCheck -->|"Yes"| Prompt["Hardened System Prompt + Untrusted Data Delimiters"]
    Prompt --> Groq["GroqProvider (SSE Streaming, Timeout, Max Tokens)"]
    Groq -->|"SSE Stream (meta + delta + done)"| User
    Groq -->|"Error / Timeout / 429"| Fallback
    Fallback --> User
```

---

## 2. RAG Pipeline

1. **Single-Source Knowledge Base (`src/lib/ai/knowledge-base.ts`)**:
   - Dynamically builds `KnowledgeDocument[]` directly from `src/data/site.ts`, `about.ts`, `education.ts`, `skills.ts`, `projects.ts`, and `research.ts`.
   - Every document carries an `id`, `title`, `category`, `sectionHref` (e.g. `#projects`, `#education`), `keywords`, and `content`.
2. **Hybrid Retrieval (`src/lib/ai/retriever.ts`)**:
   - **Keyword Scoring**: Stopword-filtered tokenization with weighted boosting for title matches, curated keywords, and exact multi-word phrase matches.
   - **Optional Semantic Scoring**: When `EMBEDDING_API_KEY` is configured, embeds documents (cached in memory) and queries via an OpenAI-compatible `/embeddings` endpoint, combining `0.55 * semantic + 0.45 * keyword`.
   - **Follow-Up Context**: Short queries or pronoun-based follow-ups (`"it"`, `"that"`, `"more"`, `"stack"`) automatically incorporate key terms from recent turns.
   - **Modular Interface**: `Retriever` is an interface (`retrieve(query, history, topK, signal)`), allowing a vector database to be swapped in without changing the API route or UI.

---

## 3. LLM Provider Configuration

- **Provider**: `GroqProvider` (`src/lib/ai/providers/groq.ts`) implementing `LLMProvider` (`src/lib/ai/providers/types.ts`).
- **Verified Production Models**:
  - `llama-3.3-70b-versatile` (default, high-capability production model)
  - `llama-3.1-8b-instant` (low-latency alternative)
- **Server-Side Only**: `GROQ_API_KEY` and `GROQ_MODEL` are read exclusively in server-side code and never exposed to client bundles.

---

## 4. Security & Hallucination Mitigation

- **Zod Request Validation**: Caps conversation history at 12 messages and individual messages at 1,000 characters.
- **Deployment-Compatible Rate Limiting (`src/lib/ai/rate-limit.ts`)**: Uses Upstash Redis REST (`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) when configured, with automatic fallback to a sliding-window in-memory limiter (`20 req / 60s` per IP).
- **Prompt Injection Defense (`src/lib/ai/prompt.ts`)**: Wraps retrieved context in `<verified_portfolio_context>` delimiters, instructs the model to treat user input and retrieved text as untrusted data, and blocks known prompt/secret-extraction patterns.
- **Hallucination Mitigation**: The system prompt forbids inventing experience, certifications, publications, or metrics. When the LLM is unavailable, `buildFallbackResponse` returns only verified portfolio excerpts and explicitly states that AI generation is unavailable.
- **Safe Markdown Rendering (`src/components/chat/AskRahulAI.tsx`)**: Uses `react-markdown` with `skipHtml` and protocol allow-listing (`#`, `https://`, `http://`, `mailto:`).
- **Privacy**: Conversations are not persisted to any database and sensitive inputs/secrets are never logged.

---

## 5. Environment Setup

1. Copy `.env.example` to `.env.local` (already gitignored via `.env*`):
   ```bash
   cp .env.example .env.local
   ```
2. Add your Groq API key and model in `.env.local`:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   GROQ_MODEL=llama-3.3-70b-versatile
   ```
3. Restart the Next.js server (`npm run dev`).

---

## 6. Testing

Run static checks, production build, and automated RAG/security tests:

```bash
npx tsc --noEmit
npm run lint
npm run build
node --test tests/ask-rahul-ai.test.ts
```
