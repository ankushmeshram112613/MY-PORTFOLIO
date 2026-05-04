"use client";

import { useEffect, useRef, useCallback } from "react";

interface GridLayoutProps {
  lineColor?: string;
  lineWidth?: number;
  snapSelectors?: string[];
  snapPadding?: number;
  visible?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function GridLayout({
  lineColor,
  lineWidth = 1,
  snapSelectors = [
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "img", "figure", "blockquote",
    "section", "article", "header", "footer", "nav",
    "[data-grid]",
  ],
  snapPadding = 0,
  visible = true,
  className,
  style,
  children,
}: GridLayoutProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const rafRef     = useRef<number | null>(null);

  const draw = useCallback(() => {
    const wrapper = wrapperRef.current;
    const canvas  = canvasRef.current;
    if (!wrapper || !canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const W   = wrapper.offsetWidth;
    const H   = wrapper.scrollHeight;

    canvas.width        = W * dpr;
    canvas.height       = H * dpr;
    canvas.style.width  = `${W}px`;
    canvas.style.height = `${H}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    if (!visible) return;

    const color =
      lineColor ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "rgba(255,255,255,0.3)"
        : "rgba(0,0,0,0.2)");

    const wr = wrapper.getBoundingClientRect();
    ctx.strokeStyle = color;
    ctx.lineWidth   = lineWidth;

    const selector = snapSelectors.join(", ");
    wrapper.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const r = el.getBoundingClientRect();
      const x = Math.round(r.left   - wr.left - snapPadding) + 0.5;
      const y = Math.round(r.top    - wr.top  + wrapper.scrollTop - snapPadding) + 0.5;
      const w = Math.round(r.width  + snapPadding * 2);
      const h = Math.round(r.height + snapPadding * 2);
      ctx.strokeRect(x, y, w, h);
    });
  }, [lineColor, lineWidth, snapSelectors, snapPadding, visible]);

  useEffect(() => {
    const schedule = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(draw);
    };

    schedule();

    const ro = new ResizeObserver(schedule);
    const mo = new MutationObserver(schedule);

    if (wrapperRef.current) {
      ro.observe(wrapperRef.current);
      mo.observe(wrapperRef.current, {
        childList: true, subtree: true,
        attributes: true, characterData: true,
      });
    }

    window.addEventListener("resize", schedule);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", schedule);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  return (
    <div ref={wrapperRef} className={className} style={{ position: "relative", minHeight: "100vh", ...style }}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 9999 }}
      />
      {children}
    </div>
  );
}
