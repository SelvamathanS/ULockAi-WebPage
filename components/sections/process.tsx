"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  { number: "01", title: "Discover", description: "We audit your AI stack, identify attack surfaces, and map out threat models specific to your LLM deployment." },
  { number: "02", title: "Design", description: "Craft a tailored security architecture — firewalls, scanners, memory shields — tuned for your use case." },
  { number: "03", title: "Develop", description: "Our engineers build and integrate the security layer into your existing pipeline with minimal code changes." },
  { number: "04", title: "Secure", description: "Run penetration tests, red-team exercises, and vulnerability scans before going live." },
  { number: "05", title: "Deploy", description: "Ship to production with confidence. Our SDK is sub-millisecond and adds zero latency at scale." },
  { number: "06", title: "Support", description: "24/7 monitoring, threat alerts, and ongoing security updates as the AI threat landscape evolves." },
];

function TimelineStep({ step, index, total }: { step: typeof steps[0]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="flex items-start gap-8 group cursor-default relative z-10">
      {/* Number bubble */}
      <div className="relative flex-shrink-0 hidden md:flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 200 }}
          className="w-16 h-16 rounded-full bg-background/95 backdrop-blur-xl border border-border group-hover:border-primary/60 transition-all flex items-center justify-center shadow-lg group-hover:shadow-primary/25 group-hover:scale-110"
          style={{ boxShadow: "0 0 0 0px rgba(37,99,235,0)" }}
          whileHover={{ boxShadow: "0 0 20px 4px rgba(37,99,235,0.2)" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-mono text-sm font-bold text-primary"
          >
            {step.number}
          </motion.span>
        </motion.div>
        {/* Line segment below each bubble (except last) */}
        {index < total - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="w-px h-12 mt-2 origin-top"
            style={{ background: "linear-gradient(to bottom, rgba(37,99,235,0.5), transparent)" }}
          />
        )}
      </div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
        animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ x: 6 }}
        className="flex-1 glass rounded-2xl p-6 border border-white/5 group-hover:border-primary/20 transition-all duration-300 relative overflow-hidden mb-6"
      >
        {/* Scan line on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at top left, rgba(37,99,235,0.07) 0%, transparent 60%)" }}
        />
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-xs text-primary md:hidden">{step.number}</span>
          <motion.h3
            className="text-lg font-semibold group-hover:text-primary transition-colors duration-300"
          >
            {step.title}
          </motion.h3>
          {/* Animated accent line under title */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
            className="flex-1 h-px origin-left"
            style={{ background: "linear-gradient(90deg, rgba(37,99,235,0.3), transparent)" }}
          />
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
      </motion.div>
    </div>
  );
}

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="py-32 relative overflow-hidden bg-secondary/20">
      {/* Animated dot grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #3b82f6 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      {/* Glow orbs */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none blur-[120px]"
        style={{ background: "radial-gradient(ellipse, rgba(79,70,229,0.05) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="h-[1px] w-24 mx-auto mb-6 origin-left"
            style={{ background: "linear-gradient(90deg, transparent, #3b82f6, transparent)" }}
          />
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-4">
            How It Works
          </span>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            >
              Our <span className="text-gradient">Process</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            From discovery to deployment — a structured path to bulletproof AI security.
          </motion.p>
        </motion.div>

        {/* Timeline Steps — each independently animated */}
        <div className="relative z-0 max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <TimelineStep key={i} step={step} index={i} total={steps.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
