"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/components/shared/AnimatedSection";
import { siteConfig } from "@/lib/data";

export function ContactSection() {
  return (
    <section id="contact-cta" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          {...fadeUp}
          className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/8 via-card to-card p-10 sm:p-14 overflow-hidden text-center"
        >
          {/* Decorative glow */}
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Available for opportunities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Let&rsquo;s Build Something
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed mb-8">
              I&apos;m actively looking for junior developer or graduate programme roles.
              Whether you have a project in mind or just want to connect — my inbox is open.
            </p>

            <div className="flex flex-wrap gap-3 justify-center mb-8">
              <Button size="lg" asChild>
                <Link href={`mailto:${siteConfig.links.email}`}>
                  <Mail size={16} className="mr-2" aria-hidden="true" />
                  {siteConfig.links.email}
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Open Contact Form</Link>
              </Button>
            </div>

            {/* Social row */}
            <div className="flex justify-center gap-5">
              {[
                { href: siteConfig.links.github, label: "GitHub", icon: Github },
                { href: siteConfig.links.linkedin, label: "LinkedIn", icon: Linkedin },
                { href: `mailto:${siteConfig.links.email}`, label: "Email", icon: Mail },
              ].map(({ href, label, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={label}
                >
                  <Icon size={20} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
