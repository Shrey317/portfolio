"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { certifications } from "@/lib/data";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeader label="My" accent="Certifications" />
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="flex flex-col gap-4 max-w-2xl"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              variants={childFadeUp}
              className="flex gap-4 items-start rounded-xl border border-border bg-card p-5 hover:border-primary/30 transition-colors"
            >
              <div className="shrink-0 mt-0.5 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Award size={18} className="text-primary" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">{cert.name}</p>
                <p className="text-primary text-xs font-medium mt-0.5">{cert.issuer}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {cert.startDate} – {cert.endDate}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}