"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function TechParticles() {
  const [isMounted, setIsMounted] = useState(false);
  const particles = Array.from({ length: 20 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            opacity: [0, 0.4, 0],
            y: ["0%", "-20%"],
            x: [null, (Math.random() - 0.5) * 20 + "%"]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          style={{
            position: "absolute",
            width: "2px",
            height: "2px",
            background: "#ffffff",
            borderRadius: "50%",
            boxShadow: "0 0 8px #ffffff"
          }}
        />
      ))}
    </div>
  );
}

