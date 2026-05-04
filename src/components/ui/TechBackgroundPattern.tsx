"use client";

import { motion } from "framer-motion";

export function TechBackgroundPattern() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: "clamp(120px, 20vw, 400px)", // Moved further left to avoid corner details
        height: "100%",
        width: "100px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontFamily: "'Montserrat', sans-serif",
        pointerEvents: "none",
        zIndex: 2,
        userSelect: "none",
        gap: "60px"
      }}
    >
      {/* Bottom Section: Stripes and Arrows (Only part remaining) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "25px" }}
      >
        <div style={{ border: "1px solid currentColor", width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", opacity: 0.5 }}>
          âœ•
        </div>

        <div style={{ width: "80px", height: "24px", border: "1px solid currentColor", position: "relative", overflow: "hidden" }}>
          <motion.div
            animate={{ x: ["-100%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: 0,
              width: "200%",
              background: "repeating-linear-gradient(45deg, currentColor, currentColor 8px, transparent 8px, transparent 16px)",
              opacity: 0.4
            }}
          />
        </div>

        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ marginTop: "10px" }}
        >
          <svg width="60" height="60" viewBox="0 0 40 40">
            <path d="M10 30 L30 10 M30 10 L30 25 M30 10 L15 10" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M15 35 L5 25 L15 25" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

