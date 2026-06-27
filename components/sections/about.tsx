"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Users, Globe, Zap } from "lucide-react";

const stats = [
  { value: 99.9, suffix: "%", label: "Threat Detection Rate", icon: <ShieldCheck className="w-5 h-5 text-primary" /> },
  { value: 2, prefix: "<", suffix: "ms", label: "Response Time", icon: <Zap className="w-5 h-5 text-accent" /> },
  { value: 500, suffix: "+", label: "Enterprises Secured", icon: <Globe className="w-5 h-5 text-primary" /> },
  { value: 24, suffix: "/7", label: "Monitoring & Support", icon: <Users className="w-5 h-5 text-accent" /> },
];

function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix?: string; prefix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      start = Math.round(ease * value * 10) / 10;
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{display % 1 === 0 ? display : display.toFixed(1)}{suffix}
    </span>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const sectionVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  };

  return (
    <section ref={ref} id="about" className="py-32 relative overflow-hidden">
      {/* Parallax background orb */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-6">
        {/* Header with strip reveal */}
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
            About ULockAI
          </span>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              The Team Behind<br />
              <span className="text-gradient">AI-First Security</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed"
          >
            ULockAI was founded to solve a critical gap: the rapid deployment of AI agents without any security guardrails. We build lightweight, developer-first tools that protect AI systems at the inference layer.
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24"
        >
          {/* Left: Vision and Mission */}
          <div className="order-2 lg:order-1 space-y-6">
            {[
              { title: "Our Vision", text: "To build a future where AI systems can act autonomously without compromising enterprise data, user privacy, or operational integrity." },
              { title: "Our Mission", text: "To provide developers with the fastest, most reliable security layer that integrates seamlessly into any LLM or Agentic pipeline, blocking threats in real-time." }
            ].map((item, i) => (
              <motion.div key={`left-${i}`} variants={itemVariants} className="group">
                <div className="flex items-start gap-4 p-6 rounded-3xl bg-background/60 backdrop-blur-xl border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 cursor-default relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(ellipse at top right, rgba(37,99,235,0.06) 0%, transparent 60%)" }}
                  />
                  <motion.div
                    whileHover={{ scaleY: 1.1 }}
                    className="w-1 h-full min-h-[4rem] bg-gradient-to-b from-primary to-accent rounded-full flex-shrink-0 mt-1"
                  />
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right */}
          <div className="order-1 lg:order-2 space-y-6">
            {[
              { title: "What We Do", text: "We build AI security infrastructure — from Prompt Injection firewalls and Memory Poisoning shields to API misuse detectors — designed for teams deploying LLMs in production." },
              { title: "Who We Serve", text: "Startups, scale-ups, and enterprise teams integrating OpenAI, Anthropic, Gemini, or open-source LLMs who need real-time protection without sacrificing performance." },
              { title: "Our Philosophy", text: "Security should be invisible to users and effortless for developers. Sub-millisecond latency, zero-config defaults, and a developer-first SDK that works in minutes." }
            ].map((item, i) => (
              <motion.div key={`right-${i}`} variants={itemVariants} className="group">
                <div className="flex items-start gap-4 p-6 rounded-3xl bg-background/60 backdrop-blur-xl border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5 cursor-default relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(ellipse at top right, rgba(79,70,229,0.06) 0%, transparent 60%)" }}
                  />
                  <div className="w-1 h-full min-h-[3rem] bg-gradient-to-b from-accent to-primary rounded-full flex-shrink-0 mt-1" />
                  <div className="relative z-10">
                    <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Animated Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="group relative p-6 text-center cursor-default rounded-3xl border border-border bg-background/60 backdrop-blur-xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(ellipse at center, rgba(37,99,235,0.06) 0%, transparent 70%)" }}
                />
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex justify-center mb-3 p-2 rounded-xl bg-secondary/50 w-fit mx-auto"
                >
                  {stat.icon}
                </motion.div>
                <div className="text-3xl font-bold tracking-tight text-foreground mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
