"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Cursor } from "@/components/cursor/Cursor";
import { LoadingScreen } from "@/components/loader/LoadingScreen";
import { Navbar } from "@/components/navbar/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/footer/Footer";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveSection, setHovering } from "@/store/slices/uiSlice";
import { EASE } from "@/lib/constants";

function BackgroundGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
        background: `radial-gradient(circle 400px at var(--x) var(--y), rgba(255,255,255,0.03), transparent)`,
      } as any}
      animate={{
        "--x": springX.get() + "px",
        "--y": springY.get() + "px",
      } as any}
    />
  );
}

export function PortfolioApp() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((s) => s.ui.isLoading);

  // ── Intersection Observer ────────────────────────────────────────────────
  const initObserver = useCallback(() => {
    const sections = ["hero", "about", "projects", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) dispatch(setActiveSection(e.target.id));
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return io;
  }, [dispatch]);

  useEffect(() => {
    if (isLoading) return;
    const io = initObserver();
    return () => io.disconnect();
  }, [isLoading, initObserver]);

  // ── Global Hover Listeners ──────────────────────────────────────────────
  useEffect(() => {
    if (isLoading) return;
    
    const handleEnter = () => dispatch(setHovering(true));
    const handleLeave = () => dispatch(setHovering(false));
    
    const targets = document.querySelectorAll("button, a, .project-card");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });
    
    return () => {
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [isLoading, dispatch]);

  return (
    <>
      <Cursor />
      <BackgroundGlow />

      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
