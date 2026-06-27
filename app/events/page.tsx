"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Calendar, MapPin, Loader2, Users, ExternalLink } from "lucide-react";
import { FloatingCard } from "@/components/ui/floating-card";

const SMARTAITHON_URL = "https://smartaithon.netlify.app";

const ongoingEvents = [
  {
    title: "SmartAIthon",
    status: "Ongoing",
    role: "Community Partner",
    date: "June 2026",
    location: "National Level Hackathon",
    desc: "ULockAI is proud to be the official Community Partner for SmartAIthon, empowering students, builders, and developers to design and deploy secure, trustworthy AI applications.",
    image: "/smartathon-cp.jpg",
    stats: "500+ Innovators",
    link: SMARTAITHON_URL,
  },
];

const upcomingEvents = [
  {
    title: "Antigravity Workshop",
    status: "Upcoming",
    role: "New Event Loading",
    date: "July 2026",
    location: "Online Masterclass",
    desc: "A hands-on, high-fidelity deep dive into Next.js 15, agentic coding with Antigravity, and building resilient security layers for LLMs. Stay tuned, registration opens soon!",
    stats: "Limited Seats",
  },
];

const pastEvents = [
  {
    title: "AI Agents Workshop",
    status: "Completed",
    role: "Technical Workshop",
    date: "May 2026",
    location: "Live Interactive Session",
    desc: "Learned how to construct, secure, and deploy agentic AI workflows. Developers walked away with practical guardrail experience and ULockAI Python SDK certificates.",
    image: "/workshop.png",
    stats: "200+ Developers",
  },
];

export default function EventsPage() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-6 py-32 min-h-screen max-w-6xl relative">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lightboxImage} alt="Event Preview" fill className="object-cover" />
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors border border-white/20"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center mb-20 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-primary border border-primary/30 bg-primary/5 mb-4"
        >
          ULockAI Hackathons &amp; Workshops
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight font-heading mb-6"
        >
          Community &amp;{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%] animate-[gradientShift_4s_ease_infinite]">
            Technical Events
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Learn, build, and deploy. Follow our active hackathons, upcoming advanced workshops, and review previous educational sessions.
        </motion.p>
      </div>

      {/* ----------------- ONGOING EVENTS ----------------- */}
      <div className="mb-20 relative z-10">
        <h2 className="text-2xl font-bold font-heading mb-8 flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          Ongoing Events
        </h2>
        <div className="grid grid-cols-1 gap-8">
          {ongoingEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-background/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-border shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-primary/40 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8">
                {/* Clickable Image */}
                <div className="lg:col-span-6 relative w-full rounded-2xl overflow-hidden border border-border group cursor-zoom-in">
                  <div
                    onClick={() => setLightboxImage(event.image)}
                    className="block absolute inset-0 z-20"
                    title={`Preview ${event.title} Image`}
                    aria-label={`Open ${event.title} image in fullscreen`}
                  >
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-300 flex items-center justify-center z-20">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-primary/30 text-sm font-medium text-primary shadow-xl">
                        Preview Image
                      </div>
                    </div>
                  </div>
                  <Image
                    src={event.image}
                    alt={event.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] z-10"
                    priority
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-emerald-500/90 border border-emerald-400 text-white font-mono text-[10px] uppercase tracking-widest shadow-lg z-30">
                    {event.status}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-6 flex flex-col justify-between py-2 text-left z-10">
                  <div>
                    <span className="text-xs font-mono tracking-wider text-accent uppercase block mb-1">
                      {event.role}
                    </span>
                    <h3 className="text-3xl font-extrabold mb-4">{event.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed mb-6">
                      {event.desc}
                    </p>
                    {/* External link CTA */}
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-primary hover:bg-primary/90 px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit SmartAIthon
                    </a>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-border/50 text-sm text-muted-foreground mt-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary shrink-0" />
                      <span>{event.stats}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ----------------- UPCOMING & PAST GRID ----------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-10">
        {/* Upcoming (Teaser) */}
        <div>
          <h2 className="text-2xl font-bold font-heading mb-8 flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-accent animate-spin" />
            Upcoming Events
          </h2>
          {upcomingEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-full"
            >
              <FloatingCard className="h-full p-8 flex flex-col justify-between border-2 border-dashed border-accent/30 hover:border-accent/60 bg-accent/[0.03] shadow-[0_8px_30px_rgb(0,0,0,0.04)]" tiltMax={6} glow>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono tracking-wider text-accent uppercase">
                      {event.role}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-accent text-white font-mono text-[9px] uppercase tracking-widest shadow-lg z-30">
                      {event.status}
                    </span>
                  </div>

                  <h3 className="text-3xl font-extrabold mb-4">{event.title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    {event.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-border/50 text-sm text-muted-foreground flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center relative z-10">
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono bg-accent/10 text-accent px-2.5 py-1 rounded-md border border-accent/20">
                    {event.stats}
                  </span>
                </div>
              </FloatingCard>
            </motion.div>
          ))}
        </div>

        {/* Past Events */}
        <div>
          <h2 className="text-2xl font-bold font-heading mb-8 flex items-center gap-3">
            <Users className="w-5 h-5 text-muted-foreground" />
            Previous Events
          </h2>
          {pastEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <FloatingCard className="p-6 flex flex-col bg-background/60 backdrop-blur-xl border border-border shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-primary/40 transition-all duration-300" tiltMax={6} glow={false}>
                <div className="relative w-full rounded-2xl overflow-hidden mb-6 border border-border group cursor-zoom-in">
                  <div
                    onClick={() => event.image && setLightboxImage(event.image)}
                    className="block absolute inset-0 z-20"
                    title={`Preview ${event.title} Image`}
                  >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center z-20">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground shadow-xl">
                        Preview Image
                      </div>
                    </div>
                  </div>
                  {event.image && (
                    <Image
                      src={event.image}
                      alt={event.title}
                      width={800}
                      height={600}
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] z-10"
                    />
                  )}
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 text-white font-mono text-[10px] uppercase tracking-widest shadow-lg z-30">
                    {event.status}
                  </div>
                </div>

                <div className="text-left relative z-10">
                  <span className="text-[10px] font-mono tracking-wider text-accent uppercase block mb-1">
                    {event.role}
                  </span>
                  <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {event.desc}
                  </p>

                  <div className="pt-5 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground mt-auto">
                    <div className="flex gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary" /> {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-primary" /> {event.stats}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono bg-secondary border border-border text-foreground px-2.5 py-0.5 rounded-md">
                      Archive
                    </span>
                  </div>
                </div>
              </FloatingCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
