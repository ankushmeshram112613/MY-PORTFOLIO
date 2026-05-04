"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FadeUp, RevealLine, InteractiveCard } from "@/components/animations";
import { OWNER, EXPERIENCE, SKILLS, EDUCATION, CERTIFICATIONS, TOOLS, EXTRA_CURRICULAR } from "@/lib/constants";

/* ── Professional History (Experience + Education) ─────────────────────────── */
function ProfessionalHistory() {
  return (
    <div style={{ width: '100%', maxWidth: '600px' }}>
      <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase", marginBottom: "20px", display: "block" }}>Experience</span>
      {EXPERIENCE.map((exp, i) => (
        <InteractiveCard key={exp.role}>
          <div style={{ marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontSize: '18px', fontWeight: 300, color: '#fff' }}>{exp.role}</div>
              <div style={{ fontSize: '11px', opacity: 0.3, color: '#fff' }}>{exp.period}</div>
            </div>
            <div style={{ fontSize: '12px', opacity: 0.5, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{exp.company}</div>
            {exp.points && (
              <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {exp.points.map((p, j) => (
                  <p key={j} style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>• {p}</p>
                ))}
              </div>
            )}
          </div>
        </InteractiveCard>
      ))}

      <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase", marginBottom: "20px", marginTop: "40px", display: "block" }}>Education</span>
      {EDUCATION.map((edu, i) => (
        <InteractiveCard key={edu.degree}>
          <div style={{ marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontSize: '14px', fontWeight: 300, color: '#fff' }}>{edu.degree}</div>
              <div style={{ fontSize: '11px', opacity: 0.3, color: '#fff' }}>{edu.period}</div>
            </div>
            <div style={{ fontSize: '12px', opacity: 0.4, color: '#fff', marginTop: '4px' }}>{edu.institution} {edu.status && `· ${edu.status}`}</div>
          </div>
        </InteractiveCard>
      ))}
    </div>
  );
}

/* ── Expertise (Skills + Certs) ───────────────────────────────────────────── */
function ExpertiseGrid() {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "48px" }}>
        {SKILLS.map((skill, i) => (
          <InteractiveCard key={skill.name}>
            <div style={{ borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: "16px" }}>
              <div style={{ fontSize: "14px", color: "#fff", fontWeight: 300 }}>{skill.name}</div>
              <div style={{ fontSize: "9px", opacity: 0.3, textTransform: "uppercase", marginTop: "4px" }}>{skill.level}</div>
            </div>
          </InteractiveCard>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
        <div>
          <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase", marginBottom: "20px", display: "block" }}>Certifications</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {CERTIFICATIONS.map((cert, i) => (
              <InteractiveCard key={cert.name}>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)", fontWeight: 200 }}>{cert.name}</span>
                  <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>{cert.issuer}</span>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
        <div>
          <span style={{ fontSize: "9px", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase", marginBottom: "20px", display: "block" }}>Tools</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {TOOLS.map(t => (
              <span key={t} style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)", padding: "4px 10px" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ParallaxSection({ id, label, title, content, ghostText, ghostPos = "left" }: { id: string, label: string, title: string, content: React.ReactNode, ghostText: string, ghostPos?: "left" | "right" }) {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 960);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <section id={id} ref={ref} className="about-parallax-section" style={{ minHeight: "100vh", width: "100%", display: "grid", position: 'relative', overflow: 'hidden' }}>
      
      <div className="section-header" style={{ 
        borderRight: (ghostPos === "left" && !isMobile) ? "1px solid rgba(255,255,255,0.05)" : "none", 
        borderLeft: (ghostPos === "right" && !isMobile) ? "1px solid rgba(255,255,255,0.05)" : "none", 
        borderBottom: "1px solid rgba(255,255,255,0.05)", 
        padding: "clamp(60px, 10vw, 120px) clamp(24px, 6vw, 96px)", 
        display: "flex", 
        flexDirection: "column", 
        justifyContent: "center",
        position: "relative"
      }}>
        <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "20px" }}>{label}</span>
        <RevealLine>
          <h1 style={{ fontFamily: "'Cormorant Garamond'", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(48px, 6vw, 100px)", color: "#fff", lineHeight: 1 }}>
            {title.split(' ').map((w, i) => i === 1 ? <span key={i}><br />{w}</span> : <span key={i}>{w} </span>)}
          </h1>
        </RevealLine>

        {/* MASSIVE MOBILE GHOST HEADING */}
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
              {ghostText}
            </motion.h2>
          </motion.div>
        )}
      </div>

      <div className="section-content" style={{ 
        borderBottom: "1px solid rgba(255,255,255,0.05)", 
        padding: "clamp(60px, 10vw, 120px) clamp(24px, 6vw, 96px)", 
        display: "flex", 
        alignItems: "center" 
      }}>
        {content}
      </div>
      
      {/* Desktop Only Absolute Position */}
      {!isMobile && (
        <motion.h1 className="parallax-ghost-text" style={{ 
          position: "absolute", 
          bottom: "40px", 
          [ghostPos]: "clamp(24px, 6vw, 96px)", 
          fontFamily: "'Montserrat'", 
          fontWeight: 800, 
          fontSize: "clamp(120px, 20vw, 320px)", 
          color: "rgba(255,255,255,0.06)", 
          lineHeight: 0.7, 
          margin: 0, 
          pointerEvents: "none",
          y: smoothY
        }}>
          {ghostText}
        </motion.h1>
      )}

      <style jsx>{`
        .about-parallax-section {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 960px) {
          .about-parallax-section {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .section-header {
            padding: 80px 24px 40px !important;
          }
          .section-content {
            padding: 40px 24px 80px !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AboutSection() {
  return (
    <div style={{ background: "#000", width: "100%" }}>
      <ParallaxSection 
        id="about" 
        label="Biography 02" 
        title="Refined Architecture" 
        content={
          <InteractiveCard>
            <p style={{ fontFamily: "'Montserrat'", fontWeight: 200, fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 1.8, color: "rgba(255,255,255,0.6)", maxWidth: "640px" }}>
              {OWNER.summary}
            </p>
          </InteractiveCard>
        } 
        ghostText="BIO" 
      />

      <ParallaxSection 
        id="skills" 
        label="Stack 03" 
        title="Technical Expertise" 
        content={<ExpertiseGrid />} 
        ghostText="TECH" 
        ghostPos="right"
      />

      <ParallaxSection 
        id="experience" 
        label="Path 04" 
        title="Journey & History" 
        content={<ProfessionalHistory />} 
        ghostText="HIST" 
      />

      <ParallaxSection 
        id="impact" 
        label="Impact 05" 
        title="Beyond The Code" 
        content={
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {EXTRA_CURRICULAR.map(item => (
              <InteractiveCard key={item.title}>
                <div style={{ borderLeft: "2px solid #fff", paddingLeft: "24px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: 400, color: "#fff", marginBottom: "8px" }}>{item.title}</h3>
                  <p style={{ fontSize: "12px", opacity: 0.5, lineHeight: 1.6, maxWidth: "400px" }}>{item.desc}</p>
                </div>
              </InteractiveCard>
            ))}
          </div>
        } 
        ghostText="COMM" 
        ghostPos="right"
      />
    </div>
  );
}
