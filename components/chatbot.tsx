"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, User, Loader2, Shield, Minimize2, Maximize2, RotateCcw } from "lucide-react";

// ── Quick suggestion chips shown before first user message ──
const SUGGESTIONS = [
  "What is ULockAI?",
  "How do I install the SDK?",
  "What threats does it protect against?",
  "Tell me about the team",
  "What services do you offer?",
  "Is there a free plan?",
];

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  ts: Date;
  error?: boolean;
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm **ULA AI**, ULockAI's security assistant 🔐\n\nI can help you with:\n- Products & SDK installation\n- AI threat protection explained\n- Team & contact details\n- Services & pricing\n\nWhat would you like to know?",
  ts: new Date(),
};

// Simple markdown renderer for bold + bullets
function RenderText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        if (line.trim() === "") return <div key={i} className="h-1" />;

        // Bullet line
        if (line.startsWith("- ") || line.startsWith("• ")) {
          const content = line.slice(2);
          return (
            <div key={i} className="flex gap-2 items-start mt-1">
              <span className="text-blue-400 mt-[5px] flex-shrink-0 text-[10px] leading-none">•</span>
              <div className="text-[13px] leading-relaxed break-words flex-1 min-w-0">
                {renderInline(content)}
              </div>
            </div>
          );
        }

        return (
          <p key={i} className="text-[13px] leading-relaxed">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="bg-white/10 text-blue-300 px-1.5 py-0.5 rounded text-[11px] font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const [status, setStatus] = useState<"idle" | "thinking" | "error">("idle");

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [isOpen]);

  const sendMessage = useCallback(async (text: string) => {
    const msg = text.trim();
    if (!msg || isLoading) return;

    setInput("");
    setStatus("thinking");
    setIsLoading(true);

    const userMsg: Message = {
      id: `u_${Date.now()}`,
      role: "user",
      text: msg,
      ts: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/ula/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, sessionId }),
      });

      const data = await res.json() as { reply?: string };
      const reply = data.reply ?? "Something went wrong. Please try again.";

      const botMsg: Message = {
        id: `b_${Date.now()}`,
        role: "assistant",
        text: reply,
        ts: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setStatus("idle");
      if (!isOpen) setHasUnread(true);
    } catch {
      const errMsg: Message = {
        id: `e_${Date.now()}`,
        role: "assistant",
        text: "I'm having trouble connecting. Please try again or email **contact.ulockai@gmail.com**.",
        ts: new Date(),
        error: true,
      };
      setMessages((prev) => [...prev, errMsg]);
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, isOpen, sessionId]);

  const handleReset = () => {
    setMessages([WELCOME]);
    setStatus("idle");
    setInput("");
  };

  const chatW = isExpanded ? "w-[420px]" : "w-[370px]";
  const chatH = isExpanded ? "h-[600px]" : "h-[500px]";
  const hasUserMessages = messages.some((m) => m.role === "user");

  return (
    <>
      {/* ── FAB button ── */}
      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full text-white flex items-center justify-center shadow-xl pointer-events-auto"
        style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)" }}
        aria-label={isOpen ? "Close ULA AI" : "Open ULA AI"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <X className="w-5 h-5" />
            </motion.span>
          ) : (
            <motion.span key="shield" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <Shield className="w-5 h-5" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Glow ring */}
        <motion.span
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.5) 0%, transparent 70%)" }}
        />

        {/* Unread badge */}
        <AnimatePresence>
          {hasUnread && !isOpen && (
            <motion.span
              key="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background flex items-center justify-center"
            >
              <span className="text-[8px] font-bold text-white">!</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* ── Tooltip label (Cloud bubble) ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="fixed bottom-[90px] right-[24px] z-[9998] pointer-events-none"
          >
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="relative bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-2xl shadow-[0_8px_25px_rgba(37,99,235,0.4)] whitespace-nowrap border border-blue-200"
            >
              <span className="text-[11px] font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%] animate-[gradientShift_3s_ease_infinite]">
                💬 Ask ULA AI
              </span>
              <div className="absolute right-[16px] -bottom-[5px] w-2.5 h-2.5 bg-white border-r border-b border-blue-200 rotate-45" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Chat window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed bottom-24 right-6 z-[9999] pointer-events-auto ${chatW} ${chatH} max-h-[calc(100vh-140px)] rounded-2xl flex flex-col overflow-hidden`}
            style={{
              background: "rgba(5,5,10,0.97)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(59,130,246,0.15)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.08)",
            }}
          >
            {/* ── Header ── */}
            <div
              className="flex items-center gap-3 px-4 py-3 flex-shrink-0 border-b"
              style={{
                borderColor: "rgba(59,130,246,0.12)",
                background: "linear-gradient(135deg, rgba(29,78,216,0.25) 0%, rgba(79,70,229,0.15) 100%)",
              }}
            >
              {/* Avatar with pulse */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #4f46e5)" }}
                >
                  <Shield className="w-[18px] h-[18px] text-white" />
                </div>
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-[-3px] rounded-full border border-blue-500/30 pointer-events-none"
                />
                {/* Online dot */}
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2"
                  style={{ borderColor: "rgba(5,5,10,0.97)" }} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">ULA AI</p>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="text-[10px] text-emerald-400 font-mono"
                  >
                    {status === "thinking" ? "● Thinking..." : "● Online"}
                  </motion.span>
                  <span className="text-[9px] text-white/30">· ULockAI Assistant</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                  title="Reset conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsExpanded((e) => !e)}
                  className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                  title={isExpanded ? "Compact" : "Expand"}
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* ── Messages area ── */}
            <div 
              data-lenis-prevent="true"
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 pointer-events-auto"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Avatar icon */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        msg.role === "assistant"
                          ? "bg-gradient-to-br from-blue-600 to-indigo-700"
                          : "bg-gradient-to-br from-slate-600 to-slate-700"
                      }`}
                    >
                      {msg.role === "assistant"
                        ? <Bot className="w-3.5 h-3.5 text-white" />
                        : <User className="w-3.5 h-3.5 text-white" />
                      }
                    </div>

                    {/* Bubble */}
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                        msg.role === "assistant"
                          ? msg.error
                            ? "bg-red-950/60 border border-red-500/20 text-red-300 rounded-tl-sm"
                            : "bg-white/6 border border-white/8 text-white/90 rounded-tl-sm"
                          : "text-white rounded-tr-sm"
                      }`}
                      style={
                        msg.role === "user"
                          ? { background: "linear-gradient(135deg, #1d4ed8, #4338ca)" }
                          : undefined
                      }
                    >
                      <RenderText text={msg.text} />
                      <p className={`text-[9px] mt-1.5 opacity-40 ${msg.role === "user" ? "text-right" : ""}`}>
                        {msg.ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex gap-2.5"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="bg-white/6 border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                      {[0, 0.18, 0.36].map((delay, i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay, ease: "easeInOut" }}
                          className="w-1.5 h-1.5 rounded-full bg-blue-400"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* ── Suggestion chips (only before first user message) ── */}
            <AnimatePresence>
              {!hasUserMessages && (
                <motion.div
                  key="suggestions"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-3 pb-2 flex-shrink-0"
                >
                  <div className="flex gap-1.5 flex-wrap pb-1">
                    {SUGGESTIONS.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 * i }}
                        onClick={() => sendMessage(s)}
                        className="px-2.5 py-1 rounded-full text-[11px] text-white/60 border border-white/10 hover:border-blue-500/50 hover:text-white hover:bg-blue-500/10 transition-all whitespace-nowrap"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Input bar ── */}
            <div
              className="px-3 pb-3 pt-2 flex-shrink-0 border-t"
              style={{ borderColor: "rgba(59,130,246,0.1)" }}
            >
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about ULockAI..."
                  disabled={isLoading}
                  maxLength={500}
                  className="flex-1 rounded-xl px-3.5 py-2 text-[13px] text-white placeholder-white/25 outline-none transition-all disabled:opacity-40"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(59,130,246,0.4)";
                    e.currentTarget.style.boxShadow = "0 0 0 2px rgba(59,130,246,0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <motion.button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-30"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #4338ca)" }}
                >
                  {isLoading
                    ? <Loader2 className="w-4 h-4 text-white animate-spin" />
                    : <Send className="w-4 h-4 text-white" />
                  }
                </motion.button>
              </form>
              <p className="text-center text-[9px] text-white/20 mt-2 font-mono tracking-wide">
                ULA AI · ULockAI · Powered by LLaMA-3.3-70B
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
