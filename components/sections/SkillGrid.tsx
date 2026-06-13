"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { skills } from "@/lib/data";

export function SkillGrid() {
  return (
    <section id="skills" className="py-28 px-6 bg-card/40">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeader label="My" accent="Skills" />
        </motion.div>

        <div className="flex flex-col gap-10">
          {skills.map((category) => (
            <div key={category.label}>
              {/* Category label */}
              <motion.p
                {...fadeUp}
                className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4"
              >
                {category.label}
              </motion.p>

              {/* Skill icons */}
              <motion.div
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true, margin: "-40px" }}
                variants={stagger}
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
              >
                {category.skills.map((skill) => (
                  <motion.div key={skill.name} variants={childFadeUp}>
                    <SkillBadge skill={skill} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
