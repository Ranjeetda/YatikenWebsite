"use client";

import { useCallback, useRef, useState } from "react";

const GREETING = {
  role: "assistant",
  content:
    "Hi! I'm **Yati**, Yatiken's assistant. Ask me what we do, how we work, or what a project might cost — I'm happy to help. 👋",
};

// Small hook that owns the conversation state and the streaming fetch to
// /api/chat. Keeps the panel component clean.
export function useChat() {
  const [messages, setMessages] = useState([GREETING]);
  const [status, setStatus] = useState("idle"); // idle | streaming | error
  const abortRef = useRef(null);

  const send = useCallback(
    async (text) => {
      const content = text.trim();
      if (!content || status === "streaming") return;

      // Snapshot of what we send to the server (exclude the greeting bubble).
      const history = messages.filter(
        (m, i) => !(i === 0 && m === GREETING)
      );
      const outgoing = [...history, { role: "user", content }];

      setMessages((prev) => [
        ...prev,
        { role: "user", content },
        { role: "assistant", content: "" },
      ]);
      setStatus("streaming");

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: outgoing }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          throw new Error(`Request failed (${res.status})`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (!chunk) continue;
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            next[next.length - 1] = {
              ...last,
              content: last.content + chunk,
            };
            return next;
          });
        }
        setStatus("idle");
      } catch (err) {
        if (err?.name === "AbortError") {
          setStatus("idle");
          return;
        }
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === "assistant" && !last.content) {
            next[next.length - 1] = {
              ...last,
              content:
                "Sorry — I couldn't reach the server. Please try again, or email contact@yatiken.com.",
            };
          }
          return next;
        });
        setStatus("error");
      } finally {
        abortRef.current = null;
      }
    },
    [messages, status]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { messages, status, send, stop };
}
