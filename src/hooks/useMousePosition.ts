"use client";

import { useState, useEffect } from "react";
import type { MousePosition } from "@/types";

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: -200, y: -200 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updatePosition);
    return () => window.removeEventListener("mousemove", updatePosition);
  }, []);

  return position;
}
