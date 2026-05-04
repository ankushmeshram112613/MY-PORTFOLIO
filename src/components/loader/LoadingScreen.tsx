"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppDispatch } from "@/store/hooks";
import { setLoading } from "@/store/slices/uiSlice";

// ─── Framer easing shared ─────────────────────────────────────────────────────
const E = [0.4, 0, 0.2, 1] as any;

export function LoadingScreen() {
  const dispatch = useAppDispatch();
  const WORDS = ["Design", "Create", "Inspire"];
  const TOTAL_MS = 2700;

  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  // Word cycling — stops at last word
  useEffect(() => {
    const iv = setInterval(() => {
      setWordIndex((i) => {
        if (i >= WORDS.length - 1) {
          clearInterval(iv);
          return i;
        }
        return i + 1;
      });
    }, 900);
    return () => clearInterval(iv);
  }, []);

  // rAF counter 0 → 100 over TOTAL_MS
  useEffect(() => {
    let start: number | null = null;
    let raf: number;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(((now - start) / TOTAL_MS) * 100, 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        setTimeout(() => dispatch(setLoading(false)), 400);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dispatch]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: E } }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "var(--bg)",
        overflow: "hidden",
      }}
    >
      {/* Light grain */}


      {/* Subtle vertical separator line (decorative) */}
      <div
        style={{
          position: "absolute",
          top: "clamp(32px,4vw,48px)",
          bottom: "clamp(32px,4vw,48px)",
          left: "50%",
          width: "1px",
          background:
            "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04) 30%, rgba(255,255,255,0.04) 70%, transparent)",
          pointerEvents: "none",
        }}
      />

      {/* ① Portfolio label — top left */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: E }}
        style={{
          position: "absolute",
          top: "clamp(32px, 4vw, 48px)",
          left: "clamp(32px, 4vw, 48px)",
        }}
      >
        <span className="loader-label">Portfolio</span>
      </motion.div>

      {/* ② Rotating word — center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            className="loader-word"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: E }}
            style={{ fontSize: "clamp(52px, 8vw, 96px)" }}
          >
            {WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* ③ Counter — bottom right */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: E }}
        style={{
          position: "absolute",
          bottom: "clamp(32px, 4vw, 48px)",
          right: "clamp(32px, 4vw, 48px)",
          lineHeight: 1,
        }}
      >
        <span className="loader-counter" style={{ fontSize: "clamp(64px, 10vw, 128px)" }}>
          {Math.round(progress).toString().padStart(3, "0")}
        </span>
      </motion.div>

      {/* ④ Progress bar — bottom edge */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "rgba(31,31,31,0.5)",
        }}
      >
        <motion.div
          style={{
            height: "100%",
            transformOrigin: "left",
            background: "linear-gradient(90deg, #444444 0%, #ffffff 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.25)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.1, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
