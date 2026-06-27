"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import { Menu, X, ChevronDown } from "lucide-react";

// Navigation groups with dropdowns
const navGroups = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    items: [
      { href: "/about", label: "About" },
      { href: "/team", label: "Team" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { href: "/products", label: "Products" },
      { href: "/services", label: "Services" },
    ],
  },
  {
    label: "Community",
    items: [
      { href: "/academy", label: "Academy" },
      { href: "/events", label: "Events" },
      { href: "/careers", label: "Careers" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    transition: { duration: 0.15, ease: "easeIn" as const },
  },
};

function DesktopNavItem({
  group,
}: {
  group: (typeof navGroups)[number];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if ("href" in group && !("items" in group)) {
    return (
      <Link
        href={group.href as string}
        className="relative text-muted-foreground hover:text-foreground transition-colors group py-1 text-base font-medium"
      >
        {group.label}
        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1.5 text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-1 group"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {group.label}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
      </button>

      <AnimatePresence>
        {open && "items" in group && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 min-w-[180px] bg-background/95 backdrop-blur-xl rounded-2xl border border-border shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)] z-50 overflow-hidden py-2"
          >
            {group.items!.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-primary/8 transition-all duration-150 gap-2 group/item"
              >
                <span className="w-1 h-1 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors" />
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logoSrc =
    mounted && resolvedTheme === "light"
      ? "/ulockai-light-theme.png"
      : "/ulockai-dark-theme.png";

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-64 h-16 overflow-hidden">
              {mounted && (
                <Image
                  src={logoSrc}
                  alt="ULockAI Logo"
                  fill
                  className="object-cover object-left scale-[1.3]"
                  priority
                />
              )}
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-8 items-center">
            {navGroups.map((group) => (
              <DesktopNavItem key={group.label} group={group} />
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-2.5 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg glass border border-white/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-0 w-full z-[99] bg-background/95 backdrop-blur-xl border-b border-border shadow-xl lg:hidden"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-2">
              {navGroups.map((group) => {
                if ("href" in group && !("items" in group)) {
                  return (
                    <Link
                      key={group.label}
                      href={group.href as string}
                      onClick={() => setMobileOpen(false)}
                      className="text-lg font-medium py-3 border-b border-border/50 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {group.label}
                    </Link>
                  );
                }

                const isExpanded = mobileExpanded === group.label;
                return (
                  <div key={group.label} className="border-b border-border/50">
                    <button
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : group.label)
                      }
                      className="w-full flex items-center justify-between text-lg font-medium py-3 text-muted-foreground hover:text-foreground transition-colors"
                      aria-expanded={isExpanded}
                    >
                      {group.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {isExpanded && "items" in group && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pl-4 flex flex-col gap-1">
                            {group.items!.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileExpanded(null);
                                }}
                                className="py-2 text-base text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center px-5 py-3 text-base font-semibold text-white bg-primary rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
