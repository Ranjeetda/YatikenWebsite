"use client";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import useMediaQuery from "@/app/lib/useMediaQuery";
import GlobeFallback from "./GlobeFallback";

// The heavy three.js scene is code-split and only ever rendered client-side.
// Importing it through next/dynamic({ ssr:false }) keeps it out of the static
// prerender (no window/WebGL at build) and off the critical path.
const GlobeScene = dynamic(() => import("./GlobeScene"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

/**
 * Single entry point for the 3D globe. Sections import THIS, never GlobeScene.
 * Serves the static fallback (and skips the WebGL chunk entirely) on mobile
 * and under prefers-reduced-motion.
 */
export default function GlobeCanvas({ className = "" }) {
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className={`h-full w-full ${className}`}>
      {reduce || isMobile ? <GlobeFallback /> : <GlobeScene />}
    </div>
  );
}
