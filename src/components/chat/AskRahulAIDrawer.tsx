"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Minus,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  Square,
  SquarePen,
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

const CHAT_HISTORY_KEY = "ask-rahul-ai-history";

const SUGGESTED_QUESTIONS = [
  "Who is Rahul Kumar?",
  "Tell me about his research.",
  "What projects has he developed?",
  "What are his technical skills?",
  "Show me his resume.",
  "How can I contact him?",
  "Is he available for opportunities?",
  "Explain the ManasBot architecture.",
  "What makes the Multi-Agent AI Research Assistant unique?",
];

const TECHNICAL_QUESTIONS = [
  "Explain the Multi-Agent AI Research Assistant LangGraph architecture.",
  "How does ManasBot isolate tenant pgvector data?",
  "What verified RAG & claim verification metrics were measured?",
  "How is FutureBox's server-side UTC time-locking implemented?",
  "What FastAPI streaming & security patterns does Rahul use?",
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
function nextWordBoundary(
  text: string,
  currentLen: number,
  wordsPerStep: number
): number {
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
 * ChatGPT-style opaque dark-navy AI portfolio assistant ("Ask Rahul AI")
 * with subtle fixed portrait watermark, real-time Groq SSE streaming,
 * top-anchored response reading, and recruiter-focused controls.
 */
interface AskRahulAIDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AskRahulAIDrawer({ isOpen, onClose }: AskRahulAIDrawerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [assistantMode, setAssistantMode] = useState<"recruiter" | "technical">(
    "recruiter"
  );
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [activeStreamId, setActiveStreamId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Smart scroll states: never force-scroll away from the top of a new answer
  const [followBottom, setFollowBottom] = useState(false);
  const [hasContentBelow, setHasContentBelow] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const abortRef = useRef<AbortController | null>(null);
  const chatWindowRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const messageRefs = useRef<Record<string, HTMLDivElement | null>>({});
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

  const updateScrollIndicators = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setHasContentBelow(distanceFromBottom > 24);
    setFollowBottom(distanceFromBottom <= 16);
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
    setFollowBottom(true);
    setHasContentBelow(false);
  }, []);

  // Only follow bottom if the user explicitly scrolled to the bottom or clicked Scroll to Bottom
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (followBottom) {
      el.scrollTop = el.scrollHeight;
    }
    const id = window.requestAnimationFrame(() => {
      const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
      setHasContentBelow(distance > 24);
    });
    return () => window.cancelAnimationFrame(id);
  }, [messages, statusLabel, followBottom]);

  // Auto-resize textarea cleanly
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // Check optional browser speech recognition & restore local chat history
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      const w = window as unknown as {
        SpeechRecognition?: unknown;
        webkitSpeechRecognition?: unknown;
      };
      if (w.SpeechRecognition || w.webkitSpeechRecognition) {
        setSpeechSupported(true);
      }
      try {
        const saved = window.localStorage.getItem(CHAT_HISTORY_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as UIMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed.slice(-20));
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist browser-local conversation history when idle
  useEffect(() => {
    if (isStreaming) return;
    try {
      if (messages.length > 0) {
        window.localStorage.setItem(
          CHAT_HISTORY_KEY,
          JSON.stringify(messages.slice(-20))
        );
      } else {
        window.localStorage.removeItem(CHAT_HISTORY_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [messages, isStreaming]);

  // Prevent scroll chaining from chatbot container to background page
  useEffect(() => {
    if (!isOpen) return;
    const panel = chatWindowRef.current;
    if (!panel) return;

    const handleWheel = (e: WheelEvent) => {
      const scrollEl = scrollRef.current;
      if (!scrollEl || !scrollEl.contains(e.target as Node)) {
        e.preventDefault();
        return;
      }
      const { scrollTop, scrollHeight, clientHeight } = scrollEl;
      const hasOverflow = scrollHeight > clientHeight + 1;
      if (!hasOverflow) {
        e.preventDefault();
        return;
      }
      const atTop = scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        scrollTop + clientHeight >= scrollHeight - 1 && e.deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
    };

    panel.addEventListener("wheel", handleWheel, { passive: false });
    return () => panel.removeEventListener("wheel", handleWheel);
  }, [isOpen]);

  // Lock background body scroll only on mobile full-screen overlay
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    if (window.innerWidth >= 640) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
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
      setStatusLabel("Thinking...");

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
            assistantMode,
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
    [cancelRaf, startAdaptiveReveal, assistantMode]
  );

  /**
   * Positions the newly submitted user message near the top of the viewport
   * so the assistant response can be read naturally from its beginning.
   */
  const anchorQuestionToTop = useCallback((userMsgId: string) => {
    setFollowBottom(false);
    window.requestAnimationFrame(() => {
      const container = scrollRef.current;
      const msgEl = messageRefs.current[userMsgId];
      if (!container || !msgEl) return;
      container.scrollTo({
        top: Math.max(0, msgEl.offsetTop - 14),
        behavior: "smooth",
      });
    });
  }, []);

  const handleSend = (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isStreaming) return;

    const userMsgId = nextId("usr");
    const userMsg: UIMessage = {
      id: userMsgId,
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

    anchorQuestionToTop(userMsgId);
    void streamRequest(nextConversation, assistantId);
  };

  const handleContinue = (messageId: string) => {
    if (isStreaming) return;
    const idx = messages.findIndex((m) => m.id === messageId);
    if (idx === -1) return;
    const targetMsg = messages[idx];
    if (!targetMsg || targetMsg.role !== "assistant") return;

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
    const userMsg = messages[targetUserIdx];
    const baseConversation = messages.slice(0, targetUserIdx + 1);
    const assistantId = nextId("ast");
    const assistantPlaceholder: UIMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: formatTime(),
    };

    setMessages([...baseConversation, assistantPlaceholder]);
    if (userMsg) anchorQuestionToTop(userMsg.id);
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

  const handleNewChat = () => {
    if (isStreaming) stopGeneration();
    setMessages([]);
    setFollowBottom(false);
    setHasContentBelow(false);
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Fully Opaque Dark-Navy Chat Window (#0B0F19) */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            ref={chatWindowRef}
            role="dialog"
            aria-modal="false"
            aria-label="Ask Rahul AI Chat"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`fixed z-50 flex flex-col overflow-hidden overscroll-contain border border-[#FF7900]/35 bg-[#0B0F19] shadow-[0_24px_64px_rgba(0,0,0,0.85)] ${
              isExpanded
                ? "inset-0 sm:inset-6 sm:rounded-2xl"
                : "inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[640px] sm:w-[460px] sm:rounded-2xl"
            }`}
          >
            {/* Opaque Header */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0E1424] px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#FF7900]/65 bg-[#0B0F19]">
                  <Image
                    src="/images/rahul-professional.webp"
                    alt="Rahul Kumar avatar"
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold text-white">
                      Ask Rahul AI
                    </h2>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <p className="truncate text-[11px] text-slate-400">
                    Your intelligent guide to Rahul&apos;s portfolio.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleNewChat}
                  aria-label="New chat"
                  title="New Chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-[#FF7900]"
                >
                  <SquarePen className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-label={isExpanded ? "Restore chat size" : "Expand chat"}
                  title={isExpanded ? "Minimize Window" : "Expand"}
                  className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-[#FF7900] sm:inline-flex"
                >
                  {isExpanded ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onClose()}
                  aria-label="Minimize chat"
                  title="Minimize"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-[#FF7900]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onClose()}
                  aria-label="Close chat"
                  title="Close"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Mode Switcher Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0B0F19] px-4 py-2">
              <span className="text-[11px] font-medium text-slate-400">
                Assistant Mode
              </span>
              <div
                role="group"
                aria-label="Assistant response mode"
                className="inline-flex rounded-lg border border-white/10 bg-[#0E1424] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setAssistantMode("recruiter")}
                  aria-pressed={assistantMode === "recruiter"}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    assistantMode === "recruiter"
                      ? "bg-[#FF7900] text-[#0B0F19] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantMode("technical")}
                  aria-pressed={assistantMode === "technical"}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    assistantMode === "technical"
                      ? "bg-[#FF7900] text-[#0B0F19] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Technical
                </button>
              </div>
            </div>

            {/* Opaque Message Area with Fixed Personalized Photo Watermark */}
            <div className="relative flex-1 overflow-hidden bg-[#0B0F19]">
              {/* Fixed subtle watermark inside the message area only */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <Image
                  src="/images/chat-background.webp"
                  alt=""
                  fill
                  sizes="460px"
                  className="object-cover object-top opacity-[0.11]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/45 via-[#0B0F19]/55 to-[#0B0F19]/85" />
              </div>

              {/* Scrollable Conversation Container */}
              <div
                ref={scrollRef}
                onScroll={updateScrollIndicators}
                className="relative z-10 h-full space-y-5 overflow-y-auto overscroll-y-contain scroll-auto px-4 py-5 [touch-action:pan-y]"
              >
                {messages.length === 0 ? (
                  <div className="space-y-5">
                    {/* Personalized Welcome Card */}
                    <div className="rounded-2xl border border-white/10 bg-[#111827]/95 p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#FF7900]/60 bg-[#0B0F19]">
                          <Image
                            src="/images/rahul-professional.webp"
                            alt="Rahul Kumar"
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">
                            Welcome to Ask Rahul AI
                          </h3>
                          <p className="text-xs text-slate-400">
                            AI/ML Engineer • Full Stack Developer • IIIT Lucknow
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        Ask recruiter-focused questions about Rahul&apos;s
                        flagship projects (ManasBot, Multi-Agent AI Research
                        Assistant, FutureBox), backend/AI stack, Teaching
                        Assistant role, or resume.
                      </p>
                    </div>

                    {/* Recruiter Suggested Questions */}
                    <div className="space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF7900]">
                        Suggested Questions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {(assistantMode === "technical"
                          ? TECHNICAL_QUESTIONS
                          : SUGGESTED_QUESTIONS
                        ).map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => handleSend(q)}
                            className="rounded-xl border border-white/10 bg-[#111827]/90 px-3 py-2 text-left text-xs text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:bg-[#192236] hover:text-white"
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
                        ref={(el) => {
                          messageRefs.current[msg.id] = el;
                        }}
                        className={`flex flex-col ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`flex w-full gap-2.5 ${
                            isUser ? "justify-end" : "justify-start"
                          }`}
                        >
                          {!isUser && (
                            <div className="relative mt-0.5 h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#FF7900]/50 bg-[#0B0F19]">
                              <Image
                                src="/images/rahul-professional.webp"
                                alt="Rahul AI"
                                fill
                                sizes="28px"
                                className="object-cover object-top"
                              />
                            </div>
                          )}

                          <div
                            className={`max-w-[86%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                              isUser
                                ? "border border-[#FF7900]/45 bg-[#1B1512] text-white"
                                : "border border-white/10 bg-[#121826]/95 text-slate-200"
                            }`}
                          >
                            {isUser ? (
                              <p className="whitespace-pre-wrap">
                                {msg.content}
                              </p>
                            ) : msg.content ? (
                              <div className="min-w-0 space-y-2">
                                {msg.mode === "fallback" && (
                                  <div className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                                    <span>Knowledge-Base Fallback</span>
                                  </div>
                                )}
                                <div
                                  className={`prose prose-invert prose-xs max-w-none space-y-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_a]:text-[#FF7900] [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-[#FF7900] [&_blockquote]:pl-3 [&_blockquote]:text-slate-300 [&_code]:rounded [&_code]:bg-[#0B0F19] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[11px] [&_code]:text-[#FF7900] [&_h1]:text-sm [&_h1]:font-semibold [&_h1]:text-white [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:text-white [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-white [&_li]:ml-4 [&_li]:list-disc [&_ol_li]:list-decimal [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-[#080B12] [&_pre]:p-3 [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-xs [&_td]:border [&_td]:border-white/10 [&_td]:px-2.5 [&_td]:py-1.5 [&_th]:border [&_th]:border-white/10 [&_th]:bg-white/[0.05] [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-white ${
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
                                className="flex items-center gap-2.5 py-0.5 text-xs text-slate-300"
                              >
                                <span className="relative flex h-2.5 w-2.5">
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF7900] opacity-75" />
                                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF7900]" />
                                </span>
                                <span className="font-medium text-slate-200">
                                  {statusLabel ?? "Thinking..."}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Sources */}
                        {!isUser && msg.sources && msg.sources.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5 pl-9">
                            {msg.sources.map((src) => (
                              <a
                                key={src.id}
                                href={src.sectionHref}
                                onClick={() => {
                                  if (window.innerWidth < 640) {
                                    onClose();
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
                        <div
                          className={`mt-1.5 flex flex-wrap items-center gap-2.5 text-[10px] text-slate-500 ${
                            isUser ? "" : "pl-9"
                          }`}
                        >
                          <span>{msg.timestamp}</span>
                          {!isUser && msg.content && !isThisStreaming && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleCopy(msg.id, msg.content)}
                                aria-label="Copy response"
                                title="Copy response"
                                className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-[#FF7900]"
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
                                  title="Continue response"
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
                                  title={
                                    msg.isError
                                      ? "Retry request"
                                      : "Regenerate response"
                                  }
                                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-[#FF7900]"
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

              {/* Floating Scroll to Bottom Button */}
              <AnimatePresence>
                {hasContentBelow && messages.length > 0 && (
                  <motion.button
                    type="button"
                    initial={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    onClick={() => scrollToBottom("smooth")}
                    aria-label="Scroll to latest"
                    title="Scroll to latest"
                    className="absolute bottom-3 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FF7900]/70 bg-[#0E1424] text-[#FF7900] shadow-lg transition-colors hover:bg-[#FF7900] hover:text-[#0B0F19]"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Opaque Input Area */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-white/10 bg-[#0E1424] p-3"
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={1000}
                  placeholder="Ask about Rahul's skills, projects, or experience..."
                  aria-label="Ask Rahul AI input"
                  className="max-h-32 min-h-[42px] flex-1 resize-none rounded-xl border border-white/12 bg-[#0B0F19] px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none sm:text-sm"
                />

                {speechSupported && !isStreaming && (
                  <button
                    type="button"
                    onClick={() => {
                      const w = window as unknown as {
                        SpeechRecognition?: new () => {
                          lang: string;
                          interimResults: boolean;
                          onresult: (ev: {
                            results: ArrayLike<ArrayLike<{ transcript: string }>>;
                          }) => void;
                          onerror: () => void;
                          onend: () => void;
                          start: () => void;
                        };
                        webkitSpeechRecognition?: new () => {
                          lang: string;
                          interimResults: boolean;
                          onresult: (ev: {
                            results: ArrayLike<ArrayLike<{ transcript: string }>>;
                          }) => void;
                          onerror: () => void;
                          onend: () => void;
                          start: () => void;
                        };
                      };
                      const SpeechRec =
                        w.SpeechRecognition || w.webkitSpeechRecognition;
                      if (!SpeechRec || isListening) return;
                      try {
                        const recognition = new SpeechRec();
                        recognition.lang = "en-US";
                        recognition.interimResults = false;
                        setIsListening(true);
                        recognition.onresult = (ev) => {
                          const transcript = ev.results?.[0]?.[0]?.transcript;
                          if (transcript) {
                            setInput((prev) =>
                              prev ? `${prev} ${transcript}` : transcript
                            );
                          }
                        };
                        recognition.onerror = () => setIsListening(false);
                        recognition.onend = () => setIsListening(false);
                        recognition.start();
                      } catch {
                        setIsListening(false);
                      }
                    }}
                    aria-label={isListening ? "Listening..." : "Voice input"}
                    title={isListening ? "Listening..." : "Voice input"}
                    className={`inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isListening
                        ? "border-[#FF7900] bg-[#FF7900]/20 text-[#FF7900]"
                        : "border-white/12 bg-[#0B0F19] text-slate-300 hover:border-[#FF7900] hover:text-[#FF7900]"
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="h-4 w-4" />
                    ) : (
                      <Mic className="h-4 w-4" />
                    )}
                  </button>
                )}

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={stopGeneration}
                    aria-label="Stop generating"
                    title="Stop generating"
                    className="inline-flex h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-[#FF7900]/65 bg-[#FF7900]/15 px-3.5 text-xs font-semibold text-[#FF7900] transition-colors hover:bg-[#FF7900]/25"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    title="Send message"
                    className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#FF7900] text-[#0B0F19] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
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
