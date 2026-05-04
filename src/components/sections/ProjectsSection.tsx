"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useVelocity, useTransform, useSpring, useMotionValue } from "framer-motion";
import { PROJECTS } from "@/lib/constants";
import type { Project } from "@/types";
import { useAppDispatch } from "@/store/hooks";
import { setDroneQuestion, setHovering } from "@/store/slices/uiSlice";
import { RevealLine } from "@/components/animations";

function ProjectEditorialCard({ p, index, isExpanded, onToggle, skew }: { 
  p: Project, 
  index: number, 
  isExpanded: boolean, 
  onToggle: () => void,
  skew: any
}) {
  const dispatch = useAppDispatch();
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    dispatch(setDroneQuestion(""));
    dispatch(setHovering(false));
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => {
        dispatch(setDroneQuestion(`VIEW ${p.num}`));
        dispatch(setHovering(true));
      }}
      className="project-card"
      style={{
        padding: "40px 0",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        cursor: "none",
        position: "relative",
        background: isExpanded ? "rgba(255,255,255,0.03)" : "transparent",
        perspective: "1000px",
        skewY: skew,
        width: "100%"
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.4em" }}>{p.num}</span>
          <button 
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            style={{ background: "none", border: "none", color: "#fff", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "none", opacity: 0.4 }}
          >
            {isExpanded ? "[ Close ]" : "[ Details ]"}
          </button>
        </div>
        
        <div onClick={onToggle} style={{ cursor: "none", width: "100%" }}>
          <h2 style={{ 
            fontFamily: "'Montserrat'", 
            fontWeight: 700, 
            fontSize: "clamp(32px, 4vw, 64px)", 
            color: "#fff",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            margin: "12px 0",
            maxWidth: "100%",
            display: "block"
          }}>
            {p.title}
          </h2>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ paddingTop: "20px", display: "flex", flexDirection: "column", gap: "32px" }}>
                <p style={{ fontSize: "16px", lineHeight: 1.6, color: "rgba(255,255,255,0.6)", fontWeight: 300, maxWidth: "600px" }}>
                  {p.description}
                </p>
                
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: "10px", color: "#fff", opacity: 0.5, border: "1px solid rgba(255,255,255,0.1)", padding: "6px 14px", borderRadius: "2px" }}>
                      {t}
                    </span>
                  ))}
                </div>

                <motion.a 
                  href={p.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    alignSelf: "flex-start",
                    padding: "16px 40px",
                    background: "#fff",
                    color: "#000",
                    textDecoration: "none",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Visit Project
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "12px" }}>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontWeight: 300 }}>{p.year} Collection</span>
            <div style={{ display: "flex", gap: "16px" }}>
              {p.tags.slice(0, 2).map(t => (
                <span key={t} style={{ fontSize: "9px", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{t}</span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 960);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewBase = useTransform(scrollVelocity, [-3000, 3000], [-8, 8]);
  const skew = useSpring(skewBase, { stiffness: 400, damping: 90 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const ghostY = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), { stiffness: 100, damping: 30 });

  const displayedProjects = showAll ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section id="projects" ref={containerRef} className="projects-root" style={{ minHeight: "100vh", width: "100%", display: "grid", background: "#000", position: 'relative' }}>
      
      {/* Sticky Sidebar */}
      <div className="projects-sidebar" style={{ 
        borderRight: (isMobile ? "none" : "1px solid rgba(255,255,255,0.05)"), 
        padding: "clamp(60px, 10vw, 120px) clamp(24px, 6vw, 96px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: isMobile ? "relative" : "sticky",
        top: 0,
        height: isMobile ? "auto" : "100vh"
      }}>
        <div>
          <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "20px", display: "block" }}>Curated Archive 04</span>
          <RevealLine>
            <h1 style={{ fontFamily: "'Cormorant Garamond'", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(48px, 6vw, 100px)", color: "#fff", lineHeight: 1 }}>
              Selected <br /> Digital Works
            </h1>
          </RevealLine>

          {/* MASSIVE MOBILE WORK HEADING */}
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
                y: ghostY
              }}>
                WORK
              </motion.h2>
            </motion.div>
          )}
        </div>
        
        {!isMobile && (
          <div style={{ position: "relative" }}>
            <motion.h1 className="parallax-ghost-text" style={{ fontFamily: "'Montserrat'", fontWeight: 800, fontSize: "clamp(120px, 20vw, 320px)", color: "rgba(255,255,255,0.06)", lineHeight: 0.7, margin: "0 0 -20px -10px", y: ghostY }}>
              WORK
            </motion.h1>
          </div>
        )}
      </div>

      {/* Scrolling Project List */}
      <div className="projects-list-container" style={{ 
        padding: "clamp(40px, 6vw, 80px) clamp(24px, 6vw, 96px)",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        boxSizing: "border-box"
      }}>
        <div style={{ textAlign: "right", marginBottom: "40px" }} className="archive-label">
          <span style={{ fontSize: "10px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
            Archive Size / {PROJECTS.length} Units
          </span>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          {displayedProjects.map((p, index) => (
            <ProjectEditorialCard 
              key={p.title} 
              p={p} 
              index={index} 
              isExpanded={expandedId === p.title}
              onToggle={() => setExpandedId(expandedId === p.title ? null : p.title)}
              skew={skew}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#000" }}
          onClick={() => setShowAll(!showAll)}
          style={{
            marginTop: "60px",
            background: "none",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#fff",
            padding: "16px 48px",
            borderRadius: "100px",
            fontSize: "11px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            cursor: "none",
            alignSelf: "center",
            transition: "all 0.4s ease"
          }}
        >
          {showAll ? "Minimize Archive" : "Expand Full Collection"}
        </motion.button>
      </div>

      <style jsx>{`
        .projects-root {
          grid-template-columns: 40% 60%; /* Balanced ratio */
        }
        @media (max-width: 960px) {
          .projects-root {
            display: flex !important;
            flex-direction: column !important;
          }
          .projects-sidebar {
            border-bottom: 1px solid rgba(255,255,255,0.05);
            padding: 80px 24px 40px !important;
            width: 100% !important;
          }
          .projects-list-container {
            padding: 20px 24px 80px !important;
            width: 100% !important;
          }
          .archive-label {
            text-align: left !important;
            margin-bottom: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
