"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { NAV_ITEMS } from "@/lib/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMenuOpen, toggleMenu } from "@/store/slices/uiSlice";

/* ─── Magnetic button (desktop) ────────────────────────────────────────── */
function MagneticButton({
  children, onClick, style, onMouseEnter, onMouseLeave, className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  style?: React.CSSProperties;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 150 });
  const springY = useSpring(y, { damping: 15, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.4);
    y.set((e.clientY - (top + height / 2)) * 0.4);
  };
  const handleMouseLeaveInternal = () => {
    x.set(0); y.set(0);
    onMouseLeave?.();
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeaveInternal}
      className={className}
      style={{ ...style, x: springX, y: springY, position: "relative", background: "none", border: "none", cursor: "none" }}
    >
      {children}
    </motion.button>
  );
}

/* ─── Circle expand mobile menu ─────────────────────────────────────────── */
function MobileMenu({ isOpen, scrollTo }: { isOpen: boolean; scrollTo: (id: string) => void }) {
  const dispatch = useAppDispatch();

  /* Prevent body scroll when open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu-overlay"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "#000",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Subtle noise grain overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
              opacity: 0.04,
              pointerEvents: "none",
            }}
          />

          {/* ── Close button — top right ── */}
          <motion.button
            id="mobile-menu-close"
            onClick={() => dispatch(setMenuOpen(false))}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.3, delay: 0.35 }}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              zIndex: 2,
            }}
            whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            {/* X icon */}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <line x1="1" y1="1" x2="13" y2="13" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="13" y1="1" x2="1" y2="13" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </motion.button>

          {/* ── Nav links — vertically centered ── */}
          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "32px",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Index label */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 200,
                fontSize: "8px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
                marginBottom: "8px",
              }}
            >
              Navigation
            </motion.span>

            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.label}
                id={`mobile-nav-${item.label.toLowerCase()}`}
                onClick={() => scrollTo(item.href)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "none",
                  padding: "4px 0",
                  position: "relative",
                  display: "block",
                }}
                whileHover="hover"
              >
                <motion.span
                  variants={{
                    hover: { opacity: 1 },
                    default: { opacity: 0.55 },
                  }}
                  initial="default"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 300,
                    fontStyle: "italic",
                    fontSize: "clamp(40px, 11vw, 72px)",
                    letterSpacing: "-0.03em",
                    color: "#fff",
                    lineHeight: 1,
                    display: "block",
                  }}
                >
                  {item.label}
                </motion.span>

                {/* Underline on hover */}
                <motion.div
                  variants={{
                    hover: { scaleX: 1, opacity: 0.4 },
                    default: { scaleX: 0, opacity: 0 },
                  }}
                  initial="default"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "1px",
                    background: "#fff",
                    transformOrigin: "left",
                  }}
                />
              </motion.button>
            ))}

            {/* Decorative index number */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(80px, 22vw, 160px)",
                color: "rgba(255,255,255,0.04)",
                letterSpacing: "-0.06em",
                lineHeight: 0.8,
                userSelect: "none",
                pointerEvents: "none",
                position: "absolute",
                bottom: "clamp(16px, 5vh, 40px)",
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
              }}
            >
              1126
            </motion.span>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Navbar ────────────────────────────────────────────────────────────── */
export function Navbar() {
  const dispatch = useAppDispatch();
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const isMenuOpen = useAppSelector((state) => state.ui.menuOpen);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWindowWidth(window.innerWidth);
    
    const handleScroll = () => setScrolled(window.scrollY > 40);
    const handleResize = () => setWindowWidth(window.innerWidth);
    
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    dispatch(setMenuOpen(false));
  };

  const isMobile = mounted && windowWidth <= 1024;
  const isDesktop = mounted && windowWidth > 1024;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "80px",
          zIndex: isMenuOpen ? 9000 : 9500,
          background: (scrolled && !isMenuOpen) ? "rgba(0,0,0,0.85)" : "transparent",
          backdropFilter: (scrolled && !isMenuOpen) ? "blur(20px)" : "none",
          borderBottom: isMenuOpen ? "none" : "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(20px, 5vw, 96px)",
          transition: "background 0.4s ease, border 0.4s ease",
        }}
      >
        {/* Logo */}
        <MagneticButton onClick={() => scrollTo("hero")}>
          <span style={{ color: "#fff", fontSize: "22px", fontWeight: 400, letterSpacing: "-0.02em" }}>
            1126<span style={{ color: "rgba(255,255,255,0.2)" }}>.</span>
          </span>
        </MagneticButton>

        {/* Desktop nav links — Mounted check for hydration safety */}
        <div 
          style={{ 
            display: isDesktop ? "flex" : "none", 
            gap: "56px",
            alignItems: "center" 
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            const isHovered = hoveredItem === item.label;
            return (
              <MagneticButton
                key={item.label}
                onClick={() => scrollTo(item.href)}
                onMouseEnter={() => setHoveredItem(item.label)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div style={{ position: "relative", padding: "12px 0" }}>
                  <span style={{
                    color: "#fff", 
                    fontSize: "10px", 
                    letterSpacing: "0.35em",
                    textTransform: "uppercase", 
                    opacity: isActive || isHovered ? 1 : 0.4,
                    transition: "opacity 0.4s",
                    display: "block"
                  }}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "#fff" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <AnimatePresence>
                    {isHovered && !isActive && (
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 0.3 }}
                        exit={{ scaleX: 0, opacity: 0 }}
                        style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "#fff", transformOrigin: "center" }}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </MagneticButton>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          {/* Desktop: availability badge */}
          <div 
            style={{ 
              display: isDesktop ? "flex" : "none", 
              flexDirection: "column", 
              gap: "2px", 
              textAlign: "right" 
            }}
          >
            <span style={{ fontSize: "8px", letterSpacing: "0.2em", opacity: 0.3, color: "#fff" }}>AVAILABILITY</span>
            <span style={{ fontSize: "9px", letterSpacing: "0.1em", color: "#fff" }}>OPEN FOR PROJECTS</span>
          </div>

          {/* Mobile: circle menu button */}
          <motion.button
            id="mobile-menu-btn"
            onClick={() => dispatch(toggleMenu())}
            animate={{ 
              opacity: isMenuOpen ? 0 : (isMobile ? 1 : 0),
              scale: isMenuOpen ? 0.8 : (isMobile ? 1 : 0.8),
              pointerEvents: (isMobile && !isMenuOpen) ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            style={{
              display: isMobile ? "flex" : "none",
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.25)",
              background: "transparent",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexDirection: "column",
              gap: "4px",
              position: "relative",
              overflow: "hidden",
              zIndex: 10001,
            }}
            whileHover={{ borderColor: "rgba(255,255,255,0.6)", scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
          >
            {/* Animated bars Ã¢â€ â€™ X */}
            <motion.span
              animate={isMenuOpen
                ? { rotate: 45, y: 4, width: "20px" }
                : { rotate: 0, y: 0, width: "20px" }}
              transition={{ duration: 0.3 }}
              style={{
                display: "block",
                height: "1px",
                background: "#fff",
                borderRadius: "2px",
                transformOrigin: "center",
              }}
            />
            <motion.span
              animate={isMenuOpen
                ? { opacity: 0, x: 10 }
                : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                display: "block",
                width: "14px",
                height: "1px",
                background: "#fff",
                borderRadius: "2px",
                alignSelf: "flex-end",
                marginRight: "18px",
              }}
            />
            <motion.span
              animate={isMenuOpen
                ? { rotate: -45, y: -4, width: "20px" }
                : { rotate: 0, y: 0, width: "20px" }}
              transition={{ duration: 0.3 }}
              style={{
                display: "block",
                height: "1px",
                background: "#fff",
                borderRadius: "2px",
                transformOrigin: "center",
              }}
            />
          </motion.button>
        </div>
      </motion.nav>

      <MobileMenu isOpen={isMenuOpen} scrollTo={scrollTo} />
    </>
  );
}
