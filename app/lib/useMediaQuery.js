"use client";
import { useEffect, useState } from "react";

/**
 * SSR-safe matchMedia hook. Initializes to `false` on the server / first
 * render, then syncs in an effect to avoid hydration mismatches.
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
