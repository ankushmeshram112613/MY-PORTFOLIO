"use client";

import { motion } from "framer-motion";

type SymbolType = "radial" | "crosshair" | "square-bracket" | "dots-circle" | "lines-stack" | "hud-box" | "data-wave" | "corner-accent";

export function TechnicalSymbol({ type, className, style }: { type: SymbolType; className?: string; style?: React.CSSProperties }) {
  switch (type) {
    case "radial":
      return (
        <motion.svg width="60" height="60" viewBox="0 0 60 60" className={className} style={style}>
          {[...Array(12)].map((_, i) => (
            <motion.line
              key={i}
              x1="30" y1="10" x2="30" y2="20"
              stroke="white" strokeWidth="1"
              style={{ originX: "30px", originY: "30px", rotate: i * 30 }}
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 0.3, scaleY: 1 }}
              transition={{ duration: 1, delay: i * 0.05 }}
            />
          ))}
        </motion.svg>
      );
    case "crosshair":
      return (
        <motion.svg width="40" height="40" viewBox="0 0 40 40" className={className} style={style}>
          <motion.line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeWidth="1" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.2 }} transition={{ duration: 1.5 }} />
          <motion.line x1="0" y1="20" x2="40" y2="20" stroke="white" strokeWidth="1" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.2 }} transition={{ duration: 1.5 }} />
          <motion.circle cx="20" cy="20" r="4" fill="white" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} />
        </motion.svg>
      );
    case "square-bracket":
      return (
        <motion.svg width="30" height="30" viewBox="0 0 30 30" className={className} style={style}>
          <motion.path d="M10 5 H5 V25 H10" fill="none" stroke="white" strokeWidth="1" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.3 }} transition={{ duration: 1 }} />
          <motion.path d="M20 5 H25 V25 H20" fill="none" stroke="white" strokeWidth="1" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.3 }} transition={{ duration: 1 }} />
        </motion.svg>
      );
    case "dots-circle":
      return (
        <motion.svg width="80" height="80" viewBox="0 0 80 80" className={className} style={style}>
          {[...Array(24)].map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const x = 40 + Math.cos(angle) * 30;
            const y = 40 + Math.sin(angle) * 30;
            return (
              <motion.circle
                key={i}
                cx={x} cy={y} r="1.5"
                fill="white"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.4, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.03 }}
              />
            );
          })}
        </motion.svg>
      );
    case "lines-stack":
      return (
        <motion.svg width="40" height="40" viewBox="0 0 40 40" className={className} style={style}>
          {[0, 10, 20].map((y, i) => (
            <motion.line
              key={i}
              x1="0" y1={10 + y} x2="40" y2={10 + y}
              stroke="white" strokeWidth="1"
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 0.2 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            />
          ))}
        </motion.svg>
      );
    case "hud-box":
      return (
        <motion.svg width="120" height="60" viewBox="0 0 120 60" className={className} style={style}>
          <motion.path 
            d="M5 5 H100 L115 20 V55 H20 L5 40 Z" 
            fill="none" 
            stroke="white" 
            strokeWidth="0.5" 
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.15 }}
            transition={{ duration: 2 }}
          />
          <rect x="15" y="15" width="20" height="2" fill="white" opacity="0.2" />
          <rect x="15" y="22" width="40" height="1" fill="white" opacity="0.1" />
          <text x="15" y="45" fontFamily="'Montserrat'" fontSize="5" fill="white" opacity="0.3" letterSpacing="0.2em">PRT_SCAN_77</text>
        </motion.svg>
      );
    case "data-wave":
      return (
        <motion.svg width="100" height="40" viewBox="0 0 100 40" className={className} style={style}>
          <motion.polyline
            points="0,20 10,35 20,5 30,25 40,15 50,30 60,10 70,25 80,5 90,35 100,20"
            fill="none"
            stroke="white"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 3, ease: "linear" }}
          />
          <motion.line x1="0" y1="20" x2="100" y2="20" stroke="white" strokeWidth="0.5" opacity="0.05" />
        </motion.svg>
      );
    case "corner-accent":
      return (
        <motion.svg width="30" height="30" viewBox="0 0 30 30" className={className} style={style}>
          <motion.path 
            d="M0 0 H30 V5 M30 30 V0 M0 0 V30 H5" 
            fill="none" 
            stroke="white" 
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.4 }}
          />
          <circle cx="2" cy="2" r="1.5" fill="white" opacity="0.5" />
        </motion.svg>
      );
    default:
      return null;
  }
}

