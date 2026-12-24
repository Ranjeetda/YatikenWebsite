"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, X, Sparkles } from "lucide-react";
import { useChat } from "../../lib/useChat";
import ChatMessage from "./ChatMessage";

const SUGGESTIONS = [
  "What does Yatiken do?",
  "How much is a website?",
  "Can you build a mobile app?",
];

export default function ChatPanel({ onClose, reduced }) {
  const { messages, status, send } = useChat();
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // Keep the latest message in view as text streams in.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, status]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = (e) => {
    e?.preventDefault();
    const text = input;
    setInput("");
    send(text);
  };

  const motionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 24, scale: 0.96 },
        transition: { type: "spring", stiffness: 320, damping: 30 },
      };

  return (
    <motion.div
      {...motionProps}
      className="fixed bottom-24 right-4 z-40 flex h-[min(68dvh,560px)] max-h-[calc(100dvh-7rem)] w-[min(92vw,380px)] origin-bottom-right flex-col overflow-hidden rounded-xl3 border border-[var(--border)] bg-bg-1/95 shadow-card backdrop-blur-xl sm:right-6"
      role="dialog"
      aria-label="Yatiken chat assistant"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-surface-1/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Sparkles size={16} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink-hi">Chat with Yati</p>
            <p className="text-[11px] text-ink-lo">Yatiken's AI assistant</p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close chat"
          className="rounded-full p-1.5 text-ink-lo transition-colors hover:bg-white/5 hover:text-ink-hi"
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <ChatMessage key={i} role={m.role} content={m.content} />
        ))}

        {messages.length <= 1 && (
          <div className="space-y-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="block w-full rounded-xl border border-[var(--border)] bg-surface-1/60 px-3 py-2 text-left text-xs text-ink-mid transition-colors hover:border-gold/40 hover:text-ink-hi"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={submit}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-surface-1/80 p-3"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about our services…"
          maxLength={2000}
          className="flex-1 rounded-full border border-[var(--border)] bg-white/5 px-4 py-2.5 text-sm text-ink-hi placeholder-ink-lo focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
        />
        <button
          type="submit"
          disabled={!input.trim() || status === "streaming"}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-black transition-all hover:shadow-glow-gold disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </motion.div>
  );
}
