"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Minus,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { SourceReference } from "@/lib/ai/types";

interface UIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  sources?: SourceReference[];
  mode?: "llm" | "fallback" | "guardrail";
  isIncomplete?: boolean;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  "What are Rahul's strongest technical skills?",
  "Explain the ManasBot architecture.",
  "What makes the Multi-Agent AI Research Assistant unique?",
  "Does Rahul have full-stack development experience?",
  "What backend technologies does Rahul use?",
  "What are Rahul's research interests?",
  "Tell me about Rahul's Teaching Assistant experience.",
  "Where can I download Rahul's resume?",
  "What are Rahul's GitHub and LeetCode profiles?",
];

function formatTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isSafeHref(href?: string): boolean {
  if (!href) return false;
  return (
    href.startsWith("#") ||
    (href.startsWith("/") && !href.startsWith("//")) ||
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:")
  );
}

/**
 * Advances rendered text to the next word boundary for smooth ChatGPT-like streaming.
 */
function nextWordBoundary(text: string, currentLen: number, wordsPerStep: number): number {
  let idx = currentLen;
  let words = 0;
  const len = text.length;
  while (idx < len && words < wordsPerStep) {
    while (idx < len && /\s/.test(text[idx])) idx++;
    while (idx < len && !/\s/.test(text[idx])) idx++;
    words++;
  }
  return Math.min(len, idx);
}

/**
 * Floating recruiter-facing AI portfolio assistant ("Ask Rahul AI") with
 * real-time SSE streaming, adaptive word-by-word rendering, generation controls,
 * safe GFM Markdown, and smart auto-scroll.
 */
export function AskRahulAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [activeStreamId, setActiveStreamId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [userScrolledUp, setUserScrolledUp] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const msgCounterRef = useRef(0);

  // Progressive rendering queue state for active LLM stream
  const targetTextRef = useRef("");
  const displayedLenRef = useRef(0);
  const streamDoneRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const nextId = useCallback((prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
    setUserScrolledUp(false);
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setUserScrolledUp(distanceFromBottom > 56);
  }, []);

  useEffect(() => {
    if (!userScrolledUp && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, statusLabel, isOpen, userScrolledUp]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const cancelRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  useEffect(() => cancelRaf, [cancelRaf]);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    streamDoneRef.current = true;
    cancelRaf();

    const currentId = activeStreamId;
    if (currentId) {
      setMessages((prev) =>
        prev.map((m) => {
          if (m.id !== currentId) return m;
          const hasText = m.content.trim().length > 0;
          return {
            ...m,
            content: hasText
              ? m.content
              : "Generation stopped before any tokens arrived.",
            isIncomplete: hasText,
            isError: !hasText,
          };
        })
      );
    }

    setStatusLabel(null);
    setActiveStreamId(null);
    setIsStreaming(false);
  }, [activeStreamId, cancelRaf]);

  const startAdaptiveReveal = useCallback(
    (messageId: string, onFullyRevealed: () => void) => {
      cancelRaf();

      const step = () => {
        const target = targetTextRef.current;
        const currentLen = displayedLenRef.current;

        if (currentLen < target.length) {
          const backlog = target.length - currentLen;
          const wordsPerStep =
            shouldReduceMotion || backlog > 400
              ? 8
              : backlog > 140
                ? 3
                : backlog > 40
                  ? 2
                  : 1;

          const nextLen = shouldReduceMotion
            ? target.length
            : nextWordBoundary(target, currentLen, wordsPerStep);

          displayedLenRef.current = nextLen;
          const slice = target.slice(0, nextLen);

          setMessages((prev) =>
            prev.map((m) => (m.id === messageId ? { ...m, content: slice } : m))
          );
        }

        if (
          displayedLenRef.current < targetTextRef.current.length ||
          !streamDoneRef.current
        ) {
          rafIdRef.current = window.requestAnimationFrame(step);
        } else {
          rafIdRef.current = null;
          onFullyRevealed();
        }
      };

      rafIdRef.current = window.requestAnimationFrame(step);
    },
    [cancelRaf, shouldReduceMotion]
  );

  const streamRequest = useCallback(
    async (
      conversationForApi: UIMessage[],
      targetMessageId: string,
      options?: { continueFromPartial?: boolean; initialPrefix?: string }
    ) => {
      const continueFromPartial = Boolean(options?.continueFromPartial);
      const initialPrefix = options?.initialPrefix ?? "";

      targetTextRef.current = initialPrefix;
      displayedLenRef.current = initialPrefix.length;
      streamDoneRef.current = false;

      setIsStreaming(true);
      setActiveStreamId(targetMessageId);
      setStatusLabel("Understanding your question...");
      setUserScrolledUp(false);

      const controller = new AbortController();
      abortRef.current = controller;

      let revealStarted = false;
      let truncatedByLength = false;

      const finishUi = () => {
        setStatusLabel(null);
        setActiveStreamId(null);
        setIsStreaming(false);
        abortRef.current = null;
      };

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: conversationForApi.slice(-12).map((m) => ({
              role: m.role,
              content: m.content,
            })),
            continueFromPartial,
          }),
          signal: controller.signal,
        });

        const contentType = response.headers.get("content-type") ?? "";

        if (!response.ok) {
          const errJson = (await response.json().catch(() => null)) as {
            error?: string;
          } | null;
          const errMessage =
            errJson?.error ??
            `Request failed (${response.status}). Please try again.`;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === targetMessageId
                ? {
                    ...m,
                    content: initialPrefix || errMessage,
                    mode: "fallback",
                    isError: !initialPrefix,
                    isIncomplete: Boolean(initialPrefix),
                  }
                : m
            )
          );
          finishUi();
          return;
        }

        // Immediate JSON response (fallback or guardrail — never simulated as streaming)
        if (contentType.includes("application/json")) {
          const json = (await response.json()) as {
            mode?: "fallback" | "guardrail";
            content?: string;
            sources?: SourceReference[];
          };
          setMessages((prev) =>
            prev.map((m) =>
              m.id === targetMessageId
                ? {
                    ...m,
                    content: json.content ?? "No response received.",
                    sources: json.sources,
                    mode: json.mode ?? "fallback",
                    isIncomplete: false,
                    isError: false,
                  }
                : m
            )
          );
          finishUi();
          return;
        }

        if (!response.body) {
          throw new Error("Empty response stream");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder
            .decode(value, { stream: true })
            .replace(/\r\n/g, "\n");
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const rawEvent of events) {
            const line = rawEvent.trim();
            if (!line.startsWith("data:")) continue;
            const payloadStr = line.slice(5).trim();
            if (!payloadStr) continue;

            try {
              const event = JSON.parse(payloadStr) as {
                type: "status" | "meta" | "delta" | "fallback" | "error" | "done";
                label?: string;
                content?: string;
                message?: string;
                mode?: "llm" | "fallback";
                sources?: SourceReference[];
                truncated?: boolean;
              };

              if (event.type === "status" && event.label) {
                setStatusLabel(event.label);
              } else if (event.type === "meta") {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === targetMessageId
                      ? { ...m, sources: event.sources, mode: "llm" }
                      : m
                  )
                );
              } else if (event.type === "delta" && event.content) {
                setStatusLabel(null);
                targetTextRef.current += event.content;
                if (!revealStarted) {
                  revealStarted = true;
                  startAdaptiveReveal(targetMessageId, () => {
                    if (truncatedByLength) {
                      setMessages((prev) =>
                        prev.map((m) =>
                          m.id === targetMessageId
                            ? { ...m, isIncomplete: true }
                            : m
                        )
                      );
                    }
                    finishUi();
                  });
                }
              } else if (event.type === "fallback" && event.content) {
                streamDoneRef.current = true;
                cancelRaf();
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === targetMessageId
                      ? {
                          ...m,
                          content: event.content ?? "",
                          sources: event.sources,
                          mode: "fallback",
                          isIncomplete: false,
                          isError: false,
                        }
                      : m
                  )
                );
                finishUi();
                return;
              } else if (event.type === "error" && event.message) {
                streamDoneRef.current = true;
                cancelRaf();
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === targetMessageId
                      ? {
                          ...m,
                          content: m.content || event.message || "Stream error.",
                          isError: true,
                          isIncomplete: Boolean(m.content),
                        }
                      : m
                  )
                );
                finishUi();
                return;
              } else if (event.type === "done") {
                truncatedByLength = Boolean(event.truncated);
                streamDoneRef.current = true;
                if (!revealStarted) {
                  finishUi();
                }
              }
            } catch {
              // Ignore malformed SSE frame
            }
          }
        }

        streamDoneRef.current = true;
        if (!revealStarted) {
          finishUi();
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        streamDoneRef.current = true;
        cancelRaf();
        setMessages((prev) =>
          prev.map((m) =>
            m.id === targetMessageId
              ? {
                  ...m,
                  content:
                    m.content ||
                    "Network error while contacting Ask Rahul AI. Please retry.",
                  isError: !m.content,
                  isIncomplete: Boolean(m.content),
                }
              : m
          )
        );
        finishUi();
      }
    },
    [cancelRaf, startAdaptiveReveal]
  );

  const handleSend = (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isStreaming) return;

    const userMsg: UIMessage = {
      id: nextId("usr"),
      role: "user",
      content: trimmed,
      timestamp: formatTime(),
    };

    const assistantId = nextId("ast");
    const assistantPlaceholder: UIMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: formatTime(),
    };

    const nextConversation = [...messages, userMsg];
    setMessages([...nextConversation, assistantPlaceholder]);
    if (!text) setInput("");

    void streamRequest(nextConversation, assistantId);
  };

  const handleContinue = (messageId: string) => {
    if (isStreaming) return;
    const idx = messages.findIndex((m) => m.id === messageId);
    if (idx === -1) return;
    const targetMsg = messages[idx];
    if (!targetMsg || targetMsg.role !== "assistant") return;

    // Clear incomplete flag and continue appending seamlessly
    const updatedHistory = messages.slice(0, idx + 1).map((m) =>
      m.id === messageId ? { ...m, isIncomplete: false, isError: false } : m
    );
    setMessages(updatedHistory);

    void streamRequest(updatedHistory, messageId, {
      continueFromPartial: true,
      initialPrefix: targetMsg.content,
    });
  };

  const handleRegenerateOrRetry = () => {
    if (isStreaming) return;
    const lastUserIndex = [...messages]
      .reverse()
      .findIndex((m) => m.role === "user");
    if (lastUserIndex === -1) return;

    const targetUserIdx = messages.length - 1 - lastUserIndex;
    const baseConversation = messages.slice(0, targetUserIdx + 1);
    const assistantId = nextId("ast");
    const assistantPlaceholder: UIMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: formatTime(),
    };

    setMessages([...baseConversation, assistantPlaceholder]);
    void streamRequest(baseConversation, assistantId);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleSend();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleClear = () => {
    if (isStreaming) stopGeneration();
    setMessages([]);
    setUserScrolledUp(false);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }
            }
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Ask Rahul AI assistant"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#FF7900]/60 bg-[#0b0b0e]/90 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,121,0,0.35)] backdrop-blur-xl transition-colors hover:border-[#FF7900] hover:bg-[#121216] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }
              }
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF7900] text-[#080808] shadow-[0_0_16px_#FF7900]"
            >
              <Sparkles className="h-4 w-4" />
            </motion.span>
            <span>Ask Rahul AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-label="Ask Rahul AI Chat"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`glass-panel orange-glow-border fixed z-50 flex flex-col overflow-hidden bg-[#080808]/95 ${
              isExpanded
                ? "inset-0 sm:inset-6 sm:rounded-2xl"
                : "inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[620px] sm:w-[440px] sm:rounded-2xl"
            }`}
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0d0d10]/90 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/50 bg-[#FF7900]/15 text-[#FF7900] shadow-[0_0_18px_rgba(255,121,0,0.28)]">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-white">
                    Ask Rahul AI
                  </h2>
                  <p className="truncate text-[11px] text-gray-400">
                    Your intelligent guide to Rahul&apos;s portfolio.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-[#FF7900]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-label={isExpanded ? "Restore chat size" : "Expand chat"}
                  title={isExpanded ? "Restore size" : "Expand"}
                  className="hidden h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-[#FF7900] sm:inline-flex"
                >
                  {isExpanded ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chat"
                  title="Minimize"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-[#FF7900]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  title="Close"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div className="relative flex-1 overflow-hidden">
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="h-full space-y-4 overflow-y-auto scroll-auto px-4 py-4"
              >
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-gray-300">
                      Hi! I&apos;m{" "}
                      <strong className="text-white">Ask Rahul AI</strong>. Ask
                      me anything about Rahul Kumar&apos;s background at{" "}
                      <span className="text-[#FF7900]">IIIT Lucknow</span>, his
                      technical skills, featured projects, research interests, or
                      contact links.
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF7900]">
                        Suggested Questions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {SUGGESTED_QUESTIONS.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => handleSend(q)}
                            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-gray-200 transition-colors hover:border-[#FF7900]/50 hover:bg-[#FF7900]/10 hover:text-white"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  messages.map((msg, idx) => {
                    const isUser = msg.role === "user";
                    const isThisStreaming =
                      isStreaming && activeStreamId === msg.id;
                    const isLastAssistant =
                      !isUser && idx === messages.length - 1;

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                            isUser
                              ? "bg-[#FF7900] font-medium text-[#080808]"
                              : "border border-white/10 bg-white/[0.04] text-gray-200"
                          }`}
                        >
                          {isUser ? (
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                          ) : msg.content ? (
                            <div className="min-w-0 space-y-2">
                              {msg.mode === "fallback" && (
                                <div className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-gray-400">
                                  <span>Knowledge-Base Fallback</span>
                                </div>
                              )}
                              <div
                                className={`prose prose-invert prose-xs max-w-none space-y-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_a]:text-[#FF7900] [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#FF7900] [&_blockquote]:pl-3 [&_blockquote]:text-gray-300 [&_code]:rounded [&_code]:bg-black/50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[11px] [&_code]:text-[#FF7900] [&_h1]:text-sm [&_h1]:font-semibold [&_h1]:text-white [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:text-white [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-white [&_li]:ml-4 [&_li]:list-disc [&_ol_li]:list-decimal [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-black/60 [&_pre]:p-3 [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-xs [&_td]:border [&_td]:border-white/10 [&_td]:px-2.5 [&_td]:py-1.5 [&_th]:border [&_th]:border-white/10 [&_th]:bg-white/[0.05] [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-white ${
                                  isThisStreaming && !shouldReduceMotion
                                    ? "streaming-cursor"
                                    : ""
                                }`}
                              >
                                <ReactMarkdown
                                  remarkPlugins={[remarkGfm]}
                                  skipHtml
                                  components={{
                                    table: ({ children }) => (
                                      <div className="overflow-x-auto">
                                        <table>{children}</table>
                                      </div>
                                    ),
                                    a: ({ href, children }) =>
                                      isSafeHref(href) ? (
                                        <a
                                          href={href}
                                          target={
                                            href?.startsWith("http")
                                              ? "_blank"
                                              : undefined
                                          }
                                          rel={
                                            href?.startsWith("http")
                                              ? "noopener noreferrer"
                                              : undefined
                                          }
                                        >
                                          {children}
                                        </a>
                                      ) : (
                                        <span>{children}</span>
                                      ),
                                  }}
                                >
                                  {msg.content}
                                </ReactMarkdown>
                              </div>
                            </div>
                          ) : (
                            <div
                              aria-live="polite"
                              className="flex items-center gap-2.5 py-0.5 text-xs text-gray-300"
                            >
                              <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF7900] opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF7900]" />
                              </span>
                              <span className="font-medium text-gray-200">
                                {statusLabel ?? "Generating response..."}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Sources */}
                        {!isUser && msg.sources && msg.sources.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {msg.sources.map((src) => (
                              <a
                                key={src.id}
                                href={src.sectionHref}
                                onClick={() => {
                                  if (window.innerWidth < 640) {
                                    setIsOpen(false);
                                  }
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-[#FF7900]/30 bg-[#FF7900]/10 px-2 py-0.5 font-mono text-[10px] text-[#FF7900] transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20"
                              >
                                <span>{src.title}</span>
                                <ArrowUpRight className="h-2.5 w-2.5" />
                              </a>
                            ))}
                          </div>
                        )}

                        {/* Footer Meta & Generation Controls */}
                        <div className="mt-1 flex flex-wrap items-center gap-2.5 text-[10px] text-gray-500">
                          <span>{msg.timestamp}</span>
                          {!isUser && msg.content && !isThisStreaming && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleCopy(msg.id, msg.content)}
                                aria-label="Copy response"
                                className="inline-flex items-center gap-1 text-gray-400 transition-colors hover:text-[#FF7900]"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-[#FF7900]" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              {msg.isIncomplete && !isStreaming && (
                                <button
                                  type="button"
                                  onClick={() => handleContinue(msg.id)}
                                  aria-label="Continue response"
                                  className="inline-flex items-center gap-1 text-[#FF7900] transition-colors hover:text-[#ff9838]"
                                >
                                  <Play className="h-3 w-3" />
                                  <span>Continue</span>
                                </button>
                              )}

                              {isLastAssistant && !isStreaming && (
                                <button
                                  type="button"
                                  onClick={handleRegenerateOrRetry}
                                  aria-label={
                                    msg.isError
                                      ? "Retry request"
                                      : "Regenerate response"
                                  }
                                  className="inline-flex items-center gap-1 text-gray-400 transition-colors hover:text-[#FF7900]"
                                >
                                  {msg.isError ? (
                                    <>
                                      <RefreshCw className="h-3 w-3 text-[#FF7900]" />
                                      <span className="text-[#FF7900]">
                                        Retry
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <RotateCcw className="h-3 w-3" />
                                      <span>Regenerate</span>
                                    </>
                                  )}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Scroll to Bottom Button */}
              <AnimatePresence>
                {userScrolledUp && messages.length > 0 && (
                  <motion.button
                    type="button"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    onClick={() => scrollToBottom("smooth")}
                    aria-label="Scroll to bottom"
                    className="absolute bottom-3 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FF7900]/60 bg-[#0d0d10]/95 text-[#FF7900] shadow-[0_0_16px_rgba(255,121,0,0.3)] transition-colors hover:bg-[#FF7900] hover:text-[#080808]"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 bg-[#0d0d10]/90 p-3"
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={1000}
                  placeholder="Ask about Rahul's skills, projects, or education..."
                  aria-label="Ask Rahul AI input"
                  className="max-h-28 min-h-[40px] flex-1 resize-none rounded-xl border border-white/10 bg-[#080808] px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:border-[#FF7900] focus:outline-none sm:text-sm"
                />

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={stopGeneration}
                    aria-label="Stop generation"
                    title="Stop generating"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[#FF7900]/60 bg-[#FF7900]/15 px-3 text-xs font-medium text-[#FF7900] transition-colors hover:bg-[#FF7900]/25"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7900] text-[#080808] shadow-[0_0_16px_rgba(255,121,0,0.35)] transition-all hover:bg-[#ff8c24] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
