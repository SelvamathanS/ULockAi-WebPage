"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Terminal, ShieldAlert, ScanSearch, Package, Cpu, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const products = [
  {
    icon: <ShieldAlert className="w-6 h-6" />,
    name: "ULockAI Shield",
    tagline: "AI Firewall",
    description: "Real-time guardrails that intercept malicious prompts before they reach your LLM. Zero-latency, production-ready.",
    color: "from-blue-600 to-blue-400",
    glowColor: "rgba(37,99,235,0.2)",
    href: "/products/ai-shield",
  },
  {
    icon: <ScanSearch className="w-6 h-6" />,
    name: "Prompt Scanner",
    tagline: "Injection Detector",
    description: "Scan every input for injection patterns, jailbreaks, and adversarial payloads with 99.9% detection accuracy.",
    color: "from-purple-600 to-purple-400",
    glowColor: "rgba(124,58,237,0.2)",
    href: "/products/ai-shield",
  },
  {
    icon: <Package className="w-6 h-6" />,
    name: "Secure SDK",
    tagline: "Developer Toolkit",
    description: "Drop-in Python & Node SDK. Integrate security into any LLM pipeline in under 5 minutes.",
    color: "from-indigo-600 to-indigo-400",
    glowColor: "rgba(79,70,229,0.2)",
    href: "/products/secure-sdk",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    name: "Security APIs",
    tagline: "Enterprise APIs",
    description: "REST APIs for memory poisoning detection, API misuse monitoring, and real-time threat telemetry.",
    color: "from-cyan-600 to-cyan-400",
    glowColor: "rgba(6,182,212,0.2)",
    href: "/products/apis",
  },
];

const terminalLines = [
  { text: "$ pip install ulockai", delay: 0, color: "text-[#79c0ff]" },
  { text: "Collecting ulockai...", delay: 0.8, color: "text-[#8b949e]" },
  { text: "Installing ULockAI Shield v1.0.0...", delay: 1.4, color: "text-[#8b949e]" },
  { text: "✓ Prompt Scanner loaded", delay: 2.1, color: "text-[#3fb950]" },
  { text: "✓ Memory shield active", delay: 2.7, color: "text-[#3fb950]" },
  { text: "✓ API guardian online", delay: 3.3, color: "text-[#3fb950]" },
  { text: "🔒 ULockAI is protecting your AI.", delay: 4.0, color: "text-[#79c0ff] font-bold" },
];

function AnimatedTerminal() {
  const [visible, setVisible] = useState<number[]>([]);
  const [scanLine, setScanLine] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    setScanLine(true);
    terminalLines.forEach((line, i) => {
      setTimeout(() => setVisible((v) => [...v, i]), line.delay * 1000 + 600);
    });
  }, [isInView]);

  return (
    <div ref={ref} className="rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-[#30363d]">
      {/* Terminal title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-[#30363d]">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-110 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-110 transition-all" />
        <div className="ml-4 flex items-center gap-2 text-[11px] text-[#8b949e] font-mono">
          <Terminal className="w-3 h-3" />
          bash — ulockai-terminal
        </div>
        {/* Scan indicator */}
        <AnimatePresence>
          {scanLine && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="ml-auto flex items-center gap-1.5"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-[#3fb950]"
              />
              <span className="text-[10px] text-[#3fb950] font-mono">LIVE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Terminal body — always dark */}
      <div className="bg-[#0d1117] px-5 py-5 font-mono text-sm space-y-2 min-h-[240px] relative overflow-hidden">
        {/* Scan beam effect on first appear */}
        <AnimatePresence>
          {scanLine && (
            <motion.div
              initial={{ top: 0, opacity: 0.8 }}
              animate={{ top: "100%", opacity: 0 }}
              transition={{ duration: 0.8, ease: "linear" }}
              exit={{ opacity: 0 }}
              className="absolute left-0 right-0 h-[2px] pointer-events-none z-10"
              style={{ background: "linear-gradient(90deg, transparent, #3fb950, transparent)" }}
            />
          )}
        </AnimatePresence>

        {terminalLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={visible.includes(i) ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={line.color}
          >
            {line.text}
          </motion.div>
        ))}

        {/* Blinking cursor */}
        {visible.length < terminalLines.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="text-[#3fb950] inline-block"
          >▋</motion.span>
        )}

        {/* Done checkmark */}
        <AnimatePresence>
          {visible.length === terminalLines.length && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 mt-3 pt-3 border-t border-[#30363d]"
            >
              <div className="w-5 h-5 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                <Check className="w-3 h-3 text-[#3fb950]" />
              </div>
              <span className="text-[#3fb950] text-xs">Security layer initialized successfully</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProductsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)" }} />
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(ellipse, rgba(79,70,229,0.06) 0%, transparent 70%)" }} />
      </motion.div>

      <div className="container mx-auto px-6">
        {/* Section header with scroll strip reveal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          {/* Animated strip divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[1px] w-24 mx-auto mb-6 origin-left"
            style={{ background: "linear-gradient(90deg, transparent, #3b82f6, transparent)" }}
          />
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-4"
          >
            Our Products
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            >
              Built for <span className="text-gradient">Production AI</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            A complete security stack for LLMs and AI Agents. Sub-millisecond, lightweight, and developer-first.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Product Cards with AI scan reveal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, filter: "blur(4px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                onHoverStart={() => setHoveredCard(i)}
                onHoverEnd={() => setHoveredCard(null)}
                className="group relative glass rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-all duration-500 overflow-hidden cursor-default"
                style={{ boxShadow: hoveredCard === i ? `0 20px 60px ${product.glowColor}` : undefined }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* AI scan-line sweep on hover */}
                {hoveredCard === i && (
                  <motion.div
                    initial={{ top: 0, opacity: 0.7 }}
                    animate={{ top: "110%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: "linear" }}
                    className="absolute left-0 right-0 h-[1px] pointer-events-none z-20"
                    style={{ background: `linear-gradient(90deg, transparent, ${product.glowColor.replace('0.2', '1')}, transparent)` }}
                  />
                )}
                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse at top left, ${product.glowColor} 0%, transparent 60%)` }}
                />
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative z-10 inline-flex p-3 rounded-xl bg-gradient-to-br ${product.color} mb-4 text-white shadow-lg`}
                >
                  {product.icon}
                </motion.div>
                <span className="relative z-10 text-xs text-muted-foreground font-mono mb-1 block">{product.tagline}</span>
                <h3 className="relative z-10 font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="relative z-10 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={hoveredCard === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 mt-4 flex items-center gap-1 text-xs text-primary font-medium"
                >
                  Learn more <ArrowRight className="w-3 h-3" />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 60, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatedTerminal />
            <div className="mt-6 flex justify-center">
              <Link
                href="https://github.com/ulockai/ulockai"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 glass text-sm font-medium hover:border-primary/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
              >
                View on GitHub
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
