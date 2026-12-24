"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import ChatPanel from "./ChatPanel";
import ChatNudge from "./ChatNudge";

// sessionStorage keys so attention cues don't re-nag across route changes.
const OPENED_KEY = "yati-opened";
const NUDGE_DISMISSED_KEY = "yati-nudge-dismissed";
const NUDGE_DELAY_MS = 7000;

// The only chat component the layout imports. Renders a floating button that
// toggles the conversation panel, plus attention cues (glow, unread dot, and a
// teaser nudge) shown only until the visitor first engages.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  // Whether the visitor has ever opened the chat this session. Assume true until
  // we read storage on mount, so the cues don't flash for returning visitors.
  const [hasOpened, setHasOpened] = useState(true);
  const [showNudge, setShowNudge] = useState(false);
  const reduced = useReducedMotion();

  // Read session state on mount and schedule the teaser nudge.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const opened = sessionStorage.getItem(OPENED_KEY) === "1";
    setHasOpened(opened);

    if (opened || sessionStorage.getItem(NUDGE_DISMISSED_KEY) === "1") return;
    const t = setTimeout(() => setShowNudge(true), NUDGE_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  // Mark as engaged the first time the chat opens; clears all attention cues.
  useEffect(() => {
    if (!open) return;
    setShowNudge(false);
    if (!hasOpened) {
      setHasOpened(true);
      if (typeof window !== "undefined")
        sessionStorage.setItem(OPENED_KEY, "1");
    }
  }, [open, hasOpened]);

  // Lock body scroll while open on small screens (panel can cover the page).
  useEffect(() => {
    if (typeof document === "undefined") return;
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    if (open && isMobile) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const dismissNudge = () => {
    setShowNudge(false);
    if (typeof window !== "undefined")
      sessionStorage.setItem(NUDGE_DISMISSED_KEY, "1");
  };

  const showCues = !open && !hasOpened; // glow + dot only before first engagement

  return (
    <>
      <AnimatePresence>
        {open && <ChatPanel onClose={() => setOpen(false)} reduced={reduced} />}
      </AnimatePresence>

      <AnimatePresence>
        {showNudge && !open && (
          <ChatNudge
            onOpen={() => setOpen(true)}
            onDismiss={dismissNudge}
            reduced={reduced}
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-4 z-40 sm:right-6">
        {/* pulsing glow ring — draws the eye until the visitor engages */}
        {showCues && !reduced && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/40" />
        )}

        <motion.button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close chat" : "Chat with us"}
          aria-expanded={open}
          whileHover={reduced ? undefined : { scale: 1.05 }}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold text-black shadow-glow-gold transition-shadow hover:shadow-glow-gold"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={reduced ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduced ? undefined : { rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {open ? <X size={28} /> : <MessageCircle size={28} />}
            </motion.span>
          </AnimatePresence>

          {/* unread-style dot until first engagement */}
          {showCues && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5">
              {!reduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70" />
              )}
              <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-bg-0 bg-red-500 text-[10px] font-bold leading-none text-white">
                1
              </span>
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
}
