"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useAppSelector } from "@/store/hooks";

export function Cursor() {
  const [mounted, setMounted] = useState(false);
  const droneQuestion = useAppSelector((s) => s.ui.droneQuestion);
  const hovering = useAppSelector((s) => s.ui.hovering);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for high-end organic movement
  const springX = useSpring(mouseX, { damping: 25, stiffness: 250 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 250 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <>
      {/* 1. Main Dot */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: mouseX,
          y: mouseY,
          width: "8px",
          height: "8px",
          background: "#fff",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10001,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* 2. Following Ring */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: springX,
          y: springY,
          width: hovering ? "64px" : "32px",
          height: hovering ? "64px" : "32px",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10000,
          translateX: "-50%",
          translateY: "-50%",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 25 }}
      />

      {/* 3. Drone Question Text */}
      {droneQuestion && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            x: springX,
            y: springY,
            marginLeft: "40px",
            marginTop: "10px",
            zIndex: 10002,
            pointerEvents: "none",
          }}
        >
          <div style={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            padding: "6px 12px",
            borderRadius: "4px",
            border: "1px solid rgba(255,255,255,0.2)",
            fontSize: "10px",
            color: "#fff",
            whiteSpace: "nowrap",
            letterSpacing: "0.1em",
            textTransform: "uppercase"
          }}>
            {droneQuestion}
          </div>
        </motion.div>
      )}
    </>
  );
}
