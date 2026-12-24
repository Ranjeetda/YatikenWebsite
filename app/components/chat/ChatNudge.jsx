"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

// A small teaser speech bubble that floats just above the FAB to invite the
// visitor to chat. ChatWidget owns the show/hide/dismiss logic; this is pure UI.
export default function ChatNudge({ onOpen, onDismiss, reduced }) {
  const motionProps = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 12, scale: 0.92 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.92 },
        transition: { type: "spring", stiffness: 380, damping: 26 },
      };

  return (
    <motion.div
      {...motionProps}
      className="fixed bottom-24 right-4 z-50 w-[min(78vw,260px)] origin-bottom-right sm:right-6"
    >
      <div className="relative rounded-xl3 border border-[var(--border)] bg-bg-1/95 p-3.5 pr-8 shadow-card backdrop-blur-xl">
        <button
          onClick={onDismiss}
          aria-label="Dismiss"
          className="absolute right-1.5 top-1.5 rounded-full p-1 text-ink-lo transition-colors hover:bg-white/5 hover:text-ink-hi"
        >
          <X size={14} />
        </button>

        <button onClick={onOpen} className="block text-left">
          <p className="text-sm leading-snug text-ink-hi">
            👋 Curious what we can build for you?
          </p>
          <p className="mt-1 text-xs text-gold">Ask Yati anything →</p>
        </button>

        {/* little pointer toward the FAB below */}
        <span className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-[var(--border)] bg-bg-1/95" />
      </div>
    </motion.div>
  );
}
