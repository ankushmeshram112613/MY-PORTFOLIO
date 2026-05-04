"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

interface MaskRevealProps {
  bodyText: string;
  maskText: string;
}

export function MaskReveal({ bodyText, maskText }: MaskRevealProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { x, y } = useMousePosition();
  const size = isHovered ? 420 : 48;

  return (
    <div
      style={{
        position: "relative",
        minHeight: "220px",
        background: "var(--bg2)",
        borderTop: "1px solid var(--stroke)",
        borderBottom: "1px solid var(--stroke)",
        overflow: "hidden",
        cursor: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px clamp(24px, 8vw, 120px)",
      }}
    >
      {/* â”€â”€ Body layer (dark, always visible) â”€â”€ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "64px clamp(24px, 8vw, 120px)",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond'",
            fontWeight: 300,
            fontSize: "clamp(20px, 2.8vw, 36px)",
            lineHeight: 1.55,
            color: "var(--muted2)",
            maxWidth: "760px",
            textAlign: "center",
            letterSpacing: "-0.01em",
          }}
        >
          I&apos;m a <span style={{ color: "var(--accent)", fontStyle: "italic" }}>selectively skilled</span> product designer with strong focus on producing high quality &amp; impactful digital experience.
        </p>
      </div>

      {/* ── Mask layer (light, revealed on hover) ── */}
      <motion.div
        animate={{
          "--mask-x": `${x - size / 2}px`,
          "--mask-y": `${y - size / 2}px`,
          "--mask-size": `${size}px`,
        } as any}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "64px clamp(24px, 8vw, 120px)",
          WebkitMaskImage: "url('/mask.svg')",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "var(--mask-x) var(--mask-y)",
          WebkitMaskSize: "var(--mask-size)",
          background: "var(--bg)",
          zIndex: 2,
        }}
      >
        <p
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            fontFamily: "'Cormorant Garamond'",
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: "clamp(20px, 2.8vw, 36px)",
            lineHeight: 1.55,
            color: "var(--text)",
            maxWidth: "760px",
            textAlign: "center",
            letterSpacing: "-0.01em",
            userSelect: "none",
          }}
        >
          {maskText}
        </p>
      </motion.div>
    </div>
  );
}

