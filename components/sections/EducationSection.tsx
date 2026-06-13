"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { education, certifications } from "@/lib/data";

export function EducationSection() {
  return (
    <section id="education" className="py-28 px-6 bg-card/40">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeader label="Education &" accent="Certifications" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Education */}
          <div>
            <motion.p
              {...fadeUp}
              className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5"
            >
              Qualifications
            </motion.p>
            <motion.div
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-40px" }}
              variants={stagger}
              className="flex flex-col gap-4"
            >
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  variants={childFadeUp}
                  className="flex gap-4 items-start rounded-xl border border-border bg-card p-5 hover:border-primary/30 transition-colors"
                >
                  <div className="shrink-0 mt-0.5 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <GraduationCap size={18} className="text-primary" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug">{edu.degree}</p>
                    <p className="text-primary text-xs font-medium mt-0.5">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mt-1">{edu.endDate}</p>
                    {edu.gpa && (
                      <p className="text-xs text-muted-foreground">GPA: {edu.gpa}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Certifications */}
          <div>
            <motion.p
              {...fadeUp}
              className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5"
            >
              Certifications
            </motion.p>
            <motion.div
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-40px" }}
              variants={stagger}
              className="flex flex-col gap-4"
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
        </div>
      </div>
    </section>
  );
}
