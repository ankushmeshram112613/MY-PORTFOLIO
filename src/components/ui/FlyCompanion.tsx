"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useAppSelector } from "@/store/hooks";

export function FlyCompanion() {
  const droneQuestion = useAppSelector((state) => state.ui.droneQuestion);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for high-end organic movement
  const springX = useSpring(mouseX, { damping: 25, stiffness: 120 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 120 });

  useEffect(() => {
    const handleInteraction = (e: any) => {
      // Direct placement of drone at cursor + offset
      if (typeof e.clientX === "number") {
        mouseX.set(e.clientX + 65);
        mouseY.set(e.clientY - 65);
      }
    };

    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("scroll", handleInteraction);
    
    return () => {
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100px",
        height: "100px",
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        pointerEvents: "none",
        zIndex: 10000,
      }}
    >
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: "100%", height: "100%", position: "relative" }}
      >
        {/* Cyberpunk HUD Thought Bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: -20 }}
          animate={droneQuestion ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.8, x: -20 }}
          style={{
            position: "absolute",
            top: "-70px",
            left: "60px",
            background: "rgba(5, 5, 5, 0.9)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderLeft: "3px solid var(--accent)",
            color: "#fff",
            padding: "12px 24px",
            fontSize: "11px",
            fontWeight: 400,
            fontFamily: "'Montserrat'",
            whiteSpace: "nowrap",
            boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
            zIndex: 10001,
            clipPath: "polygon(0% 0%, 90% 0%, 100% 20%, 100% 100%, 10% 100%, 0% 80%)",
            display: "flex",
            flexDirection: "column",
            gap: "4px"
          }}
        >
          {/* HUD Metadata */}
          <div style={{ 
            fontSize: "7px", 
            letterSpacing: "0.2em", 
            color: "var(--accent)", 
            opacity: 0.6,
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "2px"
          }}>
            <span>ID: FLY_COMPANION</span>
            <span>TYPE: AI_QUERY</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
             <span style={{ color: "var(--accent)", fontWeight: 700 }}>&gt;</span>
             <span style={{ letterSpacing: "0.05em" }}>{droneQuestion}</span>
          </div>

          {/* Bottom Bar decoration */}
          <div style={{ 
            marginTop: "6px",
            width: "30%", 
            height: "1px", 
            background: "var(--accent)", 
            opacity: 0.5 
          }} />
        </motion.div>

        <img 
          src="/fly.png" 
          alt="Fly" 
          style={{ 
            width: "100%", height: "100%", 
            objectFit: "contain", 
            opacity: loaded ? 0.8 : 0,
            filter: "drop-shadow(0 0 10px rgba(255,255,255,0.1))" 
          }} 
        />
      </motion.div>
    </motion.div>
  );
}

