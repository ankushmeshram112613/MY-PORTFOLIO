"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SOCIALS, NAV_ITEMS } from "@/lib/constants";

export function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="footer-root" style={{ 
      background: "#000",
      position: "relative",
      zIndex: 10,
      borderTop: "1px solid rgba(255,255,255,0.08)",
      overflow: "hidden"
    }}>
      
      {/* ── FOOTER GRID ── */}
      <div className="footer-grid" style={{ 
        display: "grid", 
        width: "100%",
        minHeight: "80vh"
      }}>
        
        {/* LEFT COLUMN: The Triple Information Cluster */}
        <div className="footer-left" style={{ 
          borderRight: "1px solid rgba(255,255,255,0.05)", 
          padding: "clamp(40px, 8vw, 96px) clamp(24px, 6vw, 96px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}>
          
          {/* Internal 3-Column Grid */}
          <div className="footer-info-grid" style={{ 
            display: "grid", 
            gap: "40px",
            alignItems: "flex-start"
          }}>
            {/* Navigation */}
            <div>
              <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "32px", display: "block" }}>Navigation</span>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {NAV_ITEMS.map(item => (
                  <button 
                    key={item.label} 
                    onClick={() => scrollTo(item.href)}
                    style={{ background: "none", border: "none", color: "#fff", fontSize: "14px", fontWeight: 300, textAlign: "left", cursor: "pointer", opacity: 0.6 }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* COPYRIGHT */}
            <div className="footer-copyright-container" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <div style={{ textAlign: "left", borderLeft: "1px solid rgba(255,255,255,0.05)", paddingLeft: "20px" }}>
                <span style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", display: "block", marginBottom: "8px" }}>© 2026 ARCHIVE</span>
                <span style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", display: "block" }}>MADE BY 1126 IN INDIA</span>
              </div>
            </div>

            {/* Socials */}
            <div>
              <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "32px", display: "block" }}>Connect Systems</span>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
                {SOCIALS.map(social => (
                  <a 
                    key={social.name} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: "#fff", fontSize: "14px", fontWeight: 300, textDecoration: "none", opacity: 0.6 }}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Signature Only */}
        <div className="footer-right" style={{ 
          padding: "clamp(40px, 8vw, 96px) clamp(24px, 6vw, 96px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "flex-end"
        }}>
          <motion.div style={{ y: smoothY, width: "100%", textAlign: "right" }}>
            <h1 style={{ 
              fontFamily: "'Montserrat'", 
              fontWeight: 800, 
              fontSize: "clamp(80px, 15vw, 400px)", 
              color: "#fff", 
              lineHeight: 0.7, 
              margin: "0 0 -10px 0",
              letterSpacing: "-0.04em",
              userSelect: "none",
              whiteSpace: "nowrap"
            }}>
              1126<span style={{ color: "rgba(255,255,255,0.2)" }}>.</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .footer-grid {
          grid-template-columns: 1.5fr 1fr;
        }
        .footer-info-grid {
          grid-template-columns: 1fr 1.2fr 1fr;
        }
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-left { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.05); }
        }
        @media (max-width: 768px) {
          .footer-info-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .footer-copyright-container { order: 2; }
          .footer-copyright-container > div { border-left: none !important; border-top: 1px solid rgba(255,255,255,0.05); padding: 20px 0 0 !important; }
        }
      `}</style>
    </footer>
  );
}
