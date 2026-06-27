"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  // Start visible=false to avoid flash, check after mount
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Already seen this session — never show
    if (sessionStorage.getItem("ulk-loaded")) {
      setReady(true);
      return;
    }
    // Show loader immediately
    setVisible(true);
    setReady(true);

    const dismiss = setTimeout(() => {
      sessionStorage.setItem("ulk-loaded", "1");
      setVisible(false);
    }, 1800);

    return () => clearTimeout(dismiss);
  }, []);

  // Don't render anything until we know if we should show
  if (!ready) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(37,99,235,0.15) 0%, #050508 70%)",
          }}
        >
          {/* Shield icon — draws itself */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 relative"
          >
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-[-16px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)" }}
            />
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <motion.path
                d="M32 4L8 14v18c0 14 10.7 27 24 30 13.3-3 24-16 24-30V14L32 4z"
                stroke="#3b82f6"
                strokeWidth="2.5"
                fill="rgba(37,99,235,0.08)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <motion.path
                d="M22 32l6 6 14-14"
                stroke="#60a5fa"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
              />
            </svg>
          </motion.div>

          {/* Brand */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="text-white text-2xl font-bold tracking-widest font-mono mb-1"
          >
            ULock<span className="text-blue-400">AI</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="text-blue-400/60 text-[10px] font-mono tracking-[0.25em] uppercase mb-8"
          >
            Securing AI...
          </motion.p>

          {/* Progress bar */}
          <div className="w-40 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #2563eb, #60a5fa)" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
