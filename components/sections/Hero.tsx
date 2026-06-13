"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, siteConfig } from "@/lib/data";

/* ── Typewriter ─────────────────────────────────────────── */
interface TypewriterProps {
  text: string;
  delay?: number;
}

function Typewriter({ text, delay = 600 }: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [cursorOn, setCursorOn] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let idx = 0;
    const iv = setInterval(() => {
      setDisplayed(text.slice(0, idx + 1));
      idx++;
      if (idx >= text.length) clearInterval(iv);
    }, 52);
    return () => clearInterval(iv);
  }, [started, text]);

  useEffect(() => {
    const blink = setInterval(() => setCursorOn((v) => !v), 520);
    return () => clearInterval(blink);
  }, []);

  return (
    <span>
      {displayed}
      <span
        className={`inline-block w-0.5 h-4 ml-0.5 bg-primary align-middle transition-opacity duration-100 ${
          cursorOn ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
    </span>
  );
}

/* ── Socials ────────────────────────────────────────────── */
const socials = [
  { href: siteConfig.links.github, label: "GitHub", icon: Github },
  { href: siteConfig.links.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: `mailto:${siteConfig.links.email}`, label: "Email", icon: Mail },
];

/* ── Hero ───────────────────────────────────────────────── */
export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.13),transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        {/* Terminal line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
          <code className="font-mono text-sm text-primary tracking-wide">
            <Typewriter text={hero.terminalText} />
          </code>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-none"
        >
          {hero.headline}
        </motion.h1>

        {/* Title badge */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-primary font-mono text-base sm:text-lg font-medium"
        >
          Software Engineer
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl"
        >
          {hero.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <Button size="lg" asChild>
            <Link href="/resume">
              <Download size={16} className="mr-2" aria-hidden="true" />
              Download Resume
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">
              Get In Touch →
            </Link>
          </Button>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="flex items-center gap-5 pt-2"
        >
          {socials.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-150"
              aria-label={label}
            >
              <Icon size={22} aria-hidden="true" />
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
