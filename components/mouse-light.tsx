"use client";

import { useEffect, useRef } from "react";

export function MouseLight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!lightRef.current) return;
      lightRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={lightRef}
      className="pointer-events-none fixed z-[9998] top-0 left-0 w-[400px] h-[400px] rounded-full will-change-transform"
      style={{
        background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
        transition: "transform 0.12s ease-out",
      }}
    />
  );
}
