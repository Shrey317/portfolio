"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechTag } from "@/components/shared/TechTag";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { experience } from "@/lib/data";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeader label="Work" accent="Experience" />
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
          className="relative"
        >
          {/* Vertical connector line */}
          <div
            className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {experience.map((job, i) => (
              <motion.article
                key={`${job.company}-${i}`}
                variants={childFadeUp}
                className="relative pl-10"
              >
                {/* Timeline dot */}
                <span
                  className="absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-primary bg-background flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>

                {/* Card */}
                <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-colors">
                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-base font-semibold">{job.role}</h3>
                      <p className="text-primary text-sm font-medium mt-0.5">
                        {job.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      {/* Date range */}
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar size={12} aria-hidden="true" />
                        {job.startDate} – {job.endDate}
                      </span>
                      {/* Location pill */}
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground border border-border rounded-full px-2.5 py-0.5 w-fit">
                        <MapPin size={11} aria-hidden="true" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="list-none space-y-1.5 mb-4">
                    {job.description.map((item, j) => (
                      <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-primary/60" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <TechTag key={t}>{t}</TechTag>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
