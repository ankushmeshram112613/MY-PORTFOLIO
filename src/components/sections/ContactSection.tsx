"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { OWNER } from "@/lib/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setContactFormSubmitted } from "@/store/slices/uiSlice";
import { InteractiveCard } from "@/components/animations";

export function ContactSection() {
  const dispatch = useAppDispatch();
  const submitted = useAppSelector(s => s.ui.contactFormSubmitted);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 960);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setContactFormSubmitted(true));
  };

  return (
    <section id="contact" ref={ref} className="contact-root" style={{ minHeight: "100vh", width: "100%", display: "grid", background: "#000", position: 'relative', overflow: 'hidden' }}>
      
      <div className="contact-sidebar" style={{ 
        borderRight: (isMobile ? "none" : "1px solid rgba(255,255,255,0.05)"), 
        padding: "clamp(60px, 10vw, 120px) clamp(24px, 6vw, 96px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}>
        <div>
          <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "20px", display: "block" }}>Contact 06</span>
          <h1 style={{ fontFamily: "'Cormorant Garamond'", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(48px, 6vw, 100px)", color: "#fff", lineHeight: 1 }}>
            Start A <br /> Conversation
          </h1>

          {/* MASSIVE MOBILE HELLO HEADING */}
          {isMobile && (
            <motion.div style={{ position: "relative", width: "100vw", marginLeft: "-24px" }}>
              <motion.h2 style={{ 
                fontFamily: "'Montserrat'", 
                fontWeight: 800, 
                fontSize: "clamp(100px, 30vw, 200px)", 
                color: "rgba(255,255,255,0.06)", 
                lineHeight: 0.7, 
                marginTop: "20px", 
                textTransform: "uppercase", 
                letterSpacing: "-0.05em",
                whiteSpace: "nowrap",
                y: smoothY
              }}>
                HELLO
              </motion.h2>
            </motion.div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>Email</span>
            <a href={`mailto:${OWNER.email}`} style={{ color: "#fff", textDecoration: "none", fontSize: "16px", fontWeight: 300 }}>{OWNER.email}</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>Location</span>
            <span style={{ color: "#fff", fontSize: "16px", fontWeight: 300 }}>{OWNER.location}</span>
          </div>
        </div>
      </div>

      <div className="contact-form-container" style={{ 
        padding: "clamp(60px, 10vw, 120px) clamp(24px, 6vw, 96px)",
        display: "flex",
        alignItems: "center"
      }}>
        {submitted ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 style={{ fontSize: "32px", fontWeight: 300 }}>Thank you for reaching out.</h2>
            <p style={{ opacity: 0.4, marginTop: "12px" }}>I will respond within 24 hours.</p>
          </motion.div>
        ) : (
          <InteractiveCard style={{ width: "100%", maxWidth: "500px" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>Name</span>
                <input 
                  type="text" required 
                  style={{ background: "none", border: "none", borderBottom: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 0", fontSize: "18px", outline: "none" }} 
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>Email Address</span>
                <input 
                  type="email" required 
                  style={{ background: "none", border: "none", borderBottom: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 0", fontSize: "18px", outline: "none" }} 
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>Message</span>
                <textarea 
                  rows={4} required 
                  style={{ background: "none", border: "none", borderBottom: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 0", fontSize: "18px", outline: "none", resize: "none" }} 
                />
              </div>
              <button 
                type="submit"
                style={{ alignSelf: "flex-start", padding: "16px 60px", background: "#fff", color: "#000", border: "none", fontSize: "11px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}
              >
                Send Message
              </button>
            </form>
          </InteractiveCard>
        )}
      </div>

      {!isMobile && (
        <motion.h1 className="parallax-ghost-text" style={{ 
          position: "absolute", 
          bottom: "40px", 
          right: "clamp(24px, 6vw, 96px)", 
          fontFamily: "'Montserrat'", 
          fontWeight: 800, 
          fontSize: "clamp(120px, 20vw, 320px)", 
          color: "rgba(255,255,255,0.06)", 
          lineHeight: 0.7, 
          margin: 0, 
          pointerEvents: "none",
          y: smoothY
        }}>
          HELLO
        </motion.h1>
      )}

      <style jsx>{`
        .contact-root {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 960px) {
          .contact-root {
            grid-template-columns: 1fr !important;
          }
          .contact-sidebar {
            border-bottom: 1px solid rgba(255,255,255,0.05);
            padding: 80px 24px 40px !important;
          }
          .contact-form-container {
            padding: 40px 24px 80px !important;
          }
        }
      `}</style>
    </section>
  );
}
