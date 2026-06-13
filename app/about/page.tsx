"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, Code2, Database, ShieldCheck, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechTag } from "@/components/shared/TechTag";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { siteConfig } from "@/lib/data";

// Note: metadata export cannot be used in client components.
// Move to a server wrapper if you need dynamic metadata here.
// For now, set it statically in layout.tsx or use a server component wrapper.

const stats = [
  { label: "Years studying IT", value: "3+" },
  { label: "Projects shipped", value: "3" },
  { label: "Tech internship", value: "1" },
  { label: "Grad role target", value: "2026" },
];

const interests = [
  { icon: Code2, label: "Full Stack Web Development" },
  { icon: Database, label: "Database Design & Optimisation" },
  { icon: ShieldCheck, label: "IT Security Concepts" },
  { icon: Layers, label: "Systems Analysis & Design" },
];

const techStack = [
  "JavaScript", "Python", "React", "Node.js",
  "PHP", "MySQL", "SQL", "REST APIs",
  "HTML5", "CSS3", "OOP", "Git",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hero row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">

          {/* Avatar */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-1 flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary/30 via-primary/10 to-card border border-primary/20 flex items-center justify-center">
                <span className="text-6xl font-extrabold text-primary/80 font-mono select-none">
                  SP
                </span>
              </div>
              {/* Status badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                Open to work
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-2"
          >
            <SectionHeader label="About" accent="Me" className="mb-5" />

            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m <span className="text-foreground font-medium">Shrey Patel</span>, a software
                engineering student from Lenasia, Gauteng, South Africa. I recently completed
                a BSc (Honours) in Information Technology at Eduvos, where I built a strong
                foundation in web development, database systems, software engineering
                principles, and IT security.
              </p>
              <p>
                My hands-on experience spans building responsive web applications, designing
                REST APIs, and architecting relational database systems. I completed a full
                stack development internship at BWS (Dec 2025 – Jan 2026), and I currently
                support data systems and internal tooling at Krisha Gems — where I designed
                Excel-based management systems for fleet and student accommodation operations.
              </p>
              <p>
                I&apos;m actively looking for a <span className="text-primary font-medium">
                Junior Software Engineer or Graduate Developer
                </span> role where I can contribute, keep learning, and grow within a collaborative team.
              </p>
            </div>

            <div className="mt-6">
              <Button asChild>
                <Link href="/resume">
                  <Download size={15} className="mr-2" aria-hidden="true" />
                  Download Resume
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={childFadeUp}
              className="rounded-xl border border-border bg-card p-5 text-center hover:border-primary/30 transition-colors"
            >
              <p className="text-3xl font-extrabold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech stack */}
        <motion.div {...fadeUp} className="mb-20">
          <h2 className="text-xl font-semibold mb-5">Current Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((t) => (
              <TechTag key={t} className="text-sm px-3 py-1">{t}</TechTag>
            ))}
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-20"
        >
          <motion.h2 variants={childFadeUp} className="text-xl font-semibold mb-5">
            Areas of Interest
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {interests.map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                variants={childFadeUp}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-primary" aria-hidden="true" />
                </div>
                <span className="text-sm">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div {...fadeUp} className="text-center">
          <p className="text-muted-foreground mb-4 text-sm">Ready to work together?</p>
          <div className="flex gap-3 justify-center">
            <Button asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/projects">View Projects</Link>
            </Button>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
