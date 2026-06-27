"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Link2, AtSign } from "lucide-react";
import { usePathname } from "next/navigation";

const footerLinks = {
  Services: [
    { href: "/services#ai-security", label: "AI Security" },
    { href: "/services#web-development", label: "Web Development" },
    { href: "/services#career-branding", label: "Career Branding" },
    { href: "/services#ai-development", label: "AI Development" },
  ],
  Company: [
    { href: "/academy", label: "Academy" },
    { href: "/events", label: "Events" },
    { href: "/careers", label: "Careers" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
};

export default function Footer() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => setMounted(true), []);
  const logoSrc = mounted && resolvedTheme === "light" ? "/ulockai-light-theme.png" : "/ulockai-dark-theme.png";

  return (
    <footer ref={ref} className="relative border-t border-border/50 bg-background/80 backdrop-blur-sm mt-0 overflow-hidden">
      {/* Animated background glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 40% at 50% 100%, rgba(37,99,235,0.06) 0%, transparent 70%)" }}
      />
      {/* Grid lines */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { 
          opacity: 0.4,
          backgroundPosition: ["0px 0px", "60px 60px"] 
        } : {}}
        transition={{ 
          opacity: { duration: 1, delay: 0.3 },
          backgroundPosition: { repeat: Infinity, duration: 4, ease: "linear" }
        }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="relative w-64 h-16 mb-6 overflow-hidden">
                {mounted && (
                  <Image
                    src={logoSrc}
                    alt="ULockAI"
                    fill
                    className="object-cover object-left scale-[1.3]"
                  />
                )}
              </div>
              <p className="text-muted-foreground text-base mb-6 max-w-xs leading-relaxed">
                Enterprise-grade AI Security SDK — lightweight, sub-millisecond, and developer-first protection for LLMs and AI Agents.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: <ExternalLink className="w-4 h-4" />, href: "https://github.com/ulockai/ulockai", label: "GitHub" },
                  { icon: <Link2 className="w-4 h-4" />, href: "#", label: "LinkedIn" },
                  { icon: <AtSign className="w-4 h-4" />, href: "#", label: "Twitter" },
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="p-2 rounded-lg glass border border-white/10 hover:border-primary/40 transition-colors text-muted-foreground hover:text-primary"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], groupIdx) => (
            <div key={title}>
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + groupIdx * 0.1 }}
                className="font-semibold mb-4 text-sm uppercase tracking-wider"
              >
                {title}
              </motion.h4>
              <ul className="space-y-2.5">
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + groupIdx * 0.1 + i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className="text-base text-muted-foreground hover:text-primary transition-colors relative group/link"
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary rounded-full transition-all duration-300 group-hover/link:w-full" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 pt-6 border-t border-border/30 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground gap-4"
        >
          {/* Animated divider pulse */}
          <motion.div
            className="absolute left-6 right-6 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.3), transparent)" }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <div className="flex flex-col gap-3">
            <p>© {new Date().getFullYear()} ULockAI. All rights reserved. Your AI&apos;s First Line of Defense.</p>
            {pathname === "/about" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-[10px] sm:text-xs font-medium px-3 py-1.5 rounded-full relative overflow-hidden flex items-center justify-center text-white w-fit"
                style={{
                  background: "linear-gradient(90deg, #2563EB, #60a5fa, #5B5BD6)",
                  boxShadow: "0 0 10px rgba(37,99,235,0.6), 0 0 20px rgba(37,99,235,0.3)",
                  backgroundSize: "200% auto",
                }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ backgroundPosition: ["0% center", "200% center"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10">Designed by Design Team (Selvamathan & Rudresh)</span>
              </motion.div>
            )}
          </div>
          
          <div className="flex gap-4 relative z-10">
            <Link href="/privacy" className="hover:text-foreground transition-colors hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors hover:underline">Terms of Service</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
