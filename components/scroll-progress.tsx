"use client";

import { useScroll, useSpring, motion } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[200] h-[3px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #2563EB, #60a5fa, #5B5BD6)",
        boxShadow: "0 0 10px rgba(37,99,235,0.6), 0 0 20px rgba(37,99,235,0.3)",
      }}
    />
  );
}
