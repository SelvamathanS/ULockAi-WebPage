"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Copy, Check, Terminal } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0px", "100px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const handleCopy = () => {
    navigator.clipboard.writeText("pip install ulockai");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.2,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { y: "115%", opacity: 0, filter: "blur(8px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const pillVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, delay: 1.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const pills = [
    { label: "Prompt Injection Shield", color: "bg-blue-500" },
    { label: "Memory Poisoning Guard", color: "bg-indigo-500" },
    { label: "API Firewall", color: "bg-violet-500" },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 md:py-0">

      {/* Feature pills — top */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="absolute top-28 left-0 right-0 flex items-center justify-center pointer-events-none px-6 z-20"
      >
        <ul className="hidden md:flex items-center gap-6">
          {pills.map((p, i) => (
            <motion.li
              key={p.label}
              custom={i}
              variants={pillVariants}
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase text-muted-foreground/75"
            >
              <motion.span
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                className={`w-1.5 h-1.5 rounded-full ${p.color}`}
              />
              {p.label}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* === ANIMATED BACKGROUND === */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 overflow-hidden">
        {/* Primary Blue orb */}
        <div className="aurora-orb-1 absolute top-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.2) 0%, rgba(37,99,235,0.07) 45%, transparent 70%)" }} />
        {/* Indigo orb */}
        <div className="aurora-orb-2 absolute bottom-[-15%] right-[-8%] w-[650px] h-[650px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(91,91,214,0.2) 0%, rgba(91,91,214,0.07) 45%, transparent 70%)" }} />
        {/* Cyan orb */}
        <div className="aurora-orb-3 absolute top-[30%] right-[10%] w-[450px] h-[450px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(6,182,212,0.14) 0%, rgba(6,182,212,0.05) 45%, transparent 70%)" }} />
        {/* Violet orb */}
        <div className="aurora-orb-4 absolute top-[-5%] right-[20%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.13) 0%, rgba(124,58,237,0.05) 45%, transparent 70%)" }} />
        {/* Small warm orb */}
        <div className="aurora-orb-2 absolute bottom-[10%] left-[15%] w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.10) 0%, rgba(91,91,214,0.06) 45%, transparent 70%)", animationDelay: "5s" }} />


        {/* Floating scan line */}
        <motion.div
          className="absolute left-0 right-0 h-[1px] pointer-events-none"
          style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.6), transparent)" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div style={{ y: textY, opacity }} className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-20 w-full">

          {/* Left Column: Massive Title */}
          <div className="lg:max-w-[65%] w-full">
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="font-heading font-extrabold text-[clamp(52px,9.5vw,120px)] leading-[0.9] tracking-tighter text-foreground text-left select-none flex flex-col gap-1 md:gap-2"
            >
              <span className="block overflow-hidden relative pb-1">
                <motion.span variants={lineVariants} className="block">
                  Secure Your
                </motion.span>
              </span>
              <span className="block overflow-hidden relative pb-1">
                <motion.span variants={lineVariants} className="block">
                  <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent bg-[length:200%] animate-[gradientShift_4s_ease_infinite] font-black">
                    AI
                  </span>{" "}
                  Before
                </motion.span>
              </span>
              <span className="block overflow-hidden relative pb-1">
                <motion.span variants={lineVariants} className="block">
                  It Speaks.
                </motion.span>
              </span>
            </motion.h1>
          </div>

          {/* Right Column: Description + Cmd + CTA */}
          <div className="lg:max-w-[340px] w-full flex flex-col items-start gap-6 z-10">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-muted-foreground leading-relaxed text-left font-sans"
            >
              AI Security SDK for Agents, LLMs &amp; SLMs. Lightweight, sub-millisecond, and developer-first protection against prompt injection, memory poisoning, and API misuse.
            </motion.p>

            {/* Install box — always dark terminal regardless of theme */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="relative w-full overflow-hidden rounded-xl shadow-xl shadow-black/40"
            >
              {/* Always-dark terminal shell */}
              <div className="bg-[#0d1117] border border-[#30363d] rounded-xl overflow-hidden">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-[#30363d]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <div className="ml-3 flex items-center gap-1.5 text-[10px] text-[#8b949e] font-mono">
                    <Terminal className="w-3 h-3" /> bash
                  </div>
                </div>
                {/* Terminal body */}
                <div className="px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-sm">
                    <span className="text-[#3fb950] font-bold select-none">$</span>
                    <span className="text-[#e6edf3]">pip install ulockai</span>
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.7 }}
                      className="text-[#3fb950] ml-0.5"
                    >▋</motion.span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="text-[#8b949e] hover:text-[#e6edf3] transition-colors p-1 rounded"
                    title="Copy"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#3fb950]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute inset-0 rounded-xl pointer-events-none ring-1 ring-blue-500/20" />
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap items-center gap-3 w-full"
            >
              <MagneticButton
                variant="primary"
                size="lg"
                href="https://github.com/ulockai/ulockai"
                strength={0.3}
                className="flex-1 sm:flex-initial justify-center text-center text-sm"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                variant="ghost"
                size="lg"
                href="#features"
                strength={0.2}
                className="flex-1 sm:flex-initial justify-center text-center text-sm"
              >
                View Features
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
