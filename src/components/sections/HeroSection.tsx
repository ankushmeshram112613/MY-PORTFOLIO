"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { OWNER } from "@/lib/constants";

/* ─── Horizontal marquee ticker ─────────────────────────────────────────── */
const TICKER_ITEMS = [
  "Full-Stack Developer",
  "·",
  "React & React Native",
  "·",
  "Mobile App Developer",
  "·",
  "MERN Stack",
  "·",
  "SDE Aspirant",
  "·",
  "UI / UX",
  "·",
];

function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      style={{
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "12px 0",
        width: "100%",
      }}
    >
      <motion.div
        style={{ display: "flex", gap: "32px", whiteSpace: "nowrap" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 200,
              fontSize: "9px",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color:
                item === "·"
                  ? "rgba(255,255,255,0.2)"
                  : "rgba(255,255,255,0.5)",
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── Floating ambient orb ───────────────────────────────────────────────── */
function FloatingOrb({
  x,
  y,
  size,
  delay,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
}) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 1,
      }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

/* ─── Main Component ────────────────────────────────────────────────────── */
export function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const [vw, setVw] = useState(1440); // viewport width – server-safe default
  const containerRef = useRef<HTMLDivElement>(null);

  /* Responsive breakpoints */
  const isMobile = vw < 640;   // phones
  const isTablet = vw < 1024;  // tablets + phablets

  /* Scroll-based parallax */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const videoOpacity = useTransform(scrollYProgress, [0, 0.6], [0.45, 0]);
  const contentY    = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const smoothY     = useSpring(contentY, { stiffness: 80, damping: 25 });

  /* Mouse parallax (desktop only) */
  const mouseX  = useMotionValue(0);
  const mouseY  = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 35, stiffness: 80 });
  const springY = useSpring(mouseY, { damping: 35, stiffness: 80 });
  const px = useTransform(springX, [0, 1440], [-14, 14]);
  const py = useTransform(springY, [0, 900],  [-8, 8]);

  useEffect(() => {
    const update = () => setVw(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    setLoaded(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mouseX, mouseY]);

  /* ── Derived spacing ── */
  const sidePad = isMobile ? "20px" : isTablet ? "32px" : "clamp(24px, 6vw, 80px)";

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        minHeight: "100svh",        /* svh = safe viewport height for mobile browsers */
        width: "100%",
        background: "#000",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        zIndex: 10,
      }}
    >
      {/* ── Video background ── */}
      <motion.video
        autoPlay
        muted
        loop
        playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          opacity: videoOpacity,
        }}
      />

      {/* ── Gradient overlays ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.97) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.65) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Ambient orbs (reduced on mobile to save paint) ── */}
      {!isMobile && <FloatingOrb x="5%"  y="15%" size={500} delay={0} />}
      {!isMobile && <FloatingOrb x="68%" y="52%" size={600} delay={3} />}
      <FloatingOrb x="28%" y="65%" size={isMobile ? 200 : 350} delay={6} />

      {/* ══════════════════════════════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          gap: isMobile ? "16px" : "clamp(16px, 2.5vh, 32px)",
          paddingTop: isMobile ? "80px" : "88px", /* navbar offset */
          paddingBottom: isMobile ? "32px" : "clamp(16px, 3vh, 40px)",
          y: smoothY,
        }}
      >

        {/* ─── TOP META ROW ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            padding: `0 ${sidePad}`,
            marginBottom: isMobile ? "16px" : "24px",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 200,
              fontSize: "8px",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.32)",
              whiteSpace: "nowrap",
            }}
          >
            Portfolio · 2026
          </span>
          {/* Hide coordinates on very small phones (< 380 px) */}
          {vw >= 360 && (
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 200,
                fontSize: "8px",
                letterSpacing: "0.38em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.32)",
                textAlign: "right",
                whiteSpace: "nowrap",
              }}
            >
              {isMobile ? "23°N · 77°E" : "23.2599° N · 77.4126° E"}
            </span>
          )}
        </motion.div>

        {/* ─── HERO NAME ────────────────────────────────────────────────── */}
        <div
          style={{
            padding: `0 ${sidePad}`,
            textAlign: "center",
          }}
        >
          {/* Parallax wrapper — disabled on mobile/tablet */}
          <motion.div style={isTablet ? {} : { x: px, y: py }}>

            {/* FIRST NAME */}
            <div style={{ overflow: "hidden", lineHeight: 0.88, marginBottom: "0.05em" }}>
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={loaded ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 300,
                  fontStyle: "italic",
                  /* Mobile: bigger ratio relative to screen; clamp keeps it safe */
                  fontSize: isMobile
                    ? "clamp(58px, 18vw, 100px)"
                    : "clamp(72px, 14vw, 210px)",
                  lineHeight: 0.88,
                  color: "#fff",
                  letterSpacing: "-0.04em",
                  margin: 0,
                  display: "block",
                }}
              >
                {OWNER.name.split(" ")[0]}
              </motion.h1>
            </div>

            {/* LAST NAME ROW — with flanking labels hidden on mobile */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "baseline",
                gap: isMobile ? "8px" : "clamp(10px, 2vw, 28px)",
              }}
            >
              {/* Left label — hidden on mobile */}
              {!isMobile && (
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={loaded ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 200,
                    fontSize: "clamp(8px, 0.85vw, 12px)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.38)",
                    paddingBottom: "0.4em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Full-Stack Dev
                </motion.span>
              )}

              {/* LAST NAME */}
              <div style={{ overflow: "hidden", lineHeight: 0.88 }}>
                <motion.h1
                  initial={{ y: "100%", opacity: 0 }}
                  animate={loaded ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 1.4, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 300,
                    fontStyle: "italic",
                    fontSize: isMobile
                      ? "clamp(58px, 18vw, 100px)"
                      : "clamp(72px, 14vw, 210px)",
                    lineHeight: 0.88,
                    color: "#fff",
                    letterSpacing: "-0.04em",
                    margin: 0,
                    display: "block",
                  }}
                >
                  {OWNER.name.split(" ")[1]}
                </motion.h1>
              </div>

              {/* Right label — hidden on mobile */}
              {!isMobile && (
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={loaded ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 200,
                    fontSize: "clamp(8px, 0.85vw, 12px)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.38)",
                    paddingBottom: "0.4em",
                    whiteSpace: "nowrap",
                  }}
                >
                  &amp; Mobile
                </motion.span>
              )}
            </div>

            {/* Mobile-only subtitle line */}
            {isMobile && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 200,
                  fontSize: "9px",
                  letterSpacing: "0.34em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.38)",
                  marginTop: "14px",
                  textAlign: "center",
                }}
              >
                Full-Stack &amp; Mobile Developer
              </motion.p>
            )}
          </motion.div>
        </div>

        {/* ─── TICKER ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <Ticker />
        </motion.div>

        {/* ─── BOTTOM: Bio + CTAs ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            /* Stack vertically on mobile, row on desktop */
            flexDirection: isMobile ? "column" : "row",
            justifyContent: isMobile ? "flex-start" : "space-between",
            alignItems: isMobile ? "center" : "flex-end",
            textAlign: isMobile ? "center" : "left",
            padding: `0 ${sidePad}`,
            gap: isMobile ? "16px" : "40px",
          }}
        >
          {/* Bio text */}
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 200,
              fontSize: isMobile ? "12px" : "clamp(12px, 1.05vw, 15px)",
              lineHeight: 1.78,
              color: "rgba(255,255,255,0.48)",
              maxWidth: isMobile ? "320px" : "420px",
              margin: 0,
            }}
          >
            {OWNER.summary.slice(0, isMobile ? 120 : 155)}…
          </p>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              alignItems: "center",
              flexShrink: 0,
              /* On mobile full-width row of two buttons */
              width: isMobile ? "100%" : "auto",
              justifyContent: isMobile ? "center" : "flex-end",
            }}
          >
            <button
              id="hero-work-btn"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.68)",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 200,
                fontSize: "9px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                cursor: "pointer",
                paddingBottom: "3px",
                borderBottom: "1px solid rgba(255,255,255,0.22)",
                transition: "color 0.3s, border-color 0.3s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.color = "#fff";
                el.style.borderColor = "rgba(255,255,255,0.6)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.color = "rgba(255,255,255,0.68)";
                el.style.borderColor = "rgba(255,255,255,0.22)";
              }}
            >
              View Work
            </button>

            <button
              id="hero-contact-btn"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "rgba(255,255,255,0.68)",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 200,
                fontSize: "9px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                padding: isMobile ? "11px 22px" : "13px 28px",
                cursor: "pointer",
                transition: "background 0.35s, color 0.35s, border-color 0.35s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "#fff";
                el.style.color = "#000";
                el.style.borderColor = "#fff";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "transparent";
                el.style.color = "rgba(255,255,255,0.68)";
                el.style.borderColor = "rgba(255,255,255,0.22)";
              }}
            >
              Say Hello
            </button>
          </div>
        </motion.div>

        {/* ─── GHOST "1126" — in-flow, below content, horizontally centered ── */}
        {vw >= 380 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.4 }}
            style={{
              width: "100%",
              textAlign: "center",
              marginTop: isMobile ? "12px" : "clamp(8px, 2vh, 24px)",
              lineHeight: 0.8,
              overflow: "hidden",
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 2,
            }}
          >
            <motion.span
              style={{
                display: "inline-block",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 800,
                fontSize: isMobile
                  ? "clamp(80px, 36vw, 150px)"
                  : "clamp(100px, 19vw, 320px)",
                color: "rgba(255,255,255,0.06)",
                letterSpacing: "-0.05em",
                lineHeight: 0.8,
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            >
              1126
            </motion.span>
          </motion.div>
        )}

        {/* ─── SCROLL INDICATOR — desktop / tablet only ─────────────────── */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.8 }}
            style={{
              position: "absolute",
              bottom: isTablet ? "28px" : "clamp(28px, 5vh, 44px)",
              right: sidePad,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              zIndex: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 200,
                fontSize: "7px",
                letterSpacing: "0.45em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)",
                writingMode: "vertical-rl",
                textOrientation: "mixed",
              }}
            >
              Scroll
            </span>
            <motion.div
              style={{
                width: "1px",
                background: "rgba(255,255,255,0.18)",
                transformOrigin: "top",
              }}
              animate={{ height: [18, 40, 18] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
