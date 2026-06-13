"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

/* Collect all unique tech tags */
function getAllTags(data: typeof projects): string[] {
  const set = new Set<string>();
  data.forEach((p) => p.tech.forEach((t) => set.add(t)));
  return ["All", ...Array.from(set).sort()];
}

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<string>("All");
  const allTags = useMemo(() => getAllTags(projects), []);

  const filtered = useMemo(
    () =>
      activeTag === "All"
        ? projects
        : projects.filter((p) => p.tech.includes(activeTag)),
    [activeTag]
  );

  return (
    <main className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeader
            label="All"
            accent="Projects"
            description="A complete view of everything I've built — from backend APIs to full-stack web platforms."
          />
        </motion.div>

        {/* Tag filter bar */}
        <motion.div
          {...fadeUp}
          className="flex flex-wrap gap-2 mb-10"
          role="group"
          aria-label="Filter projects by technology"
        >
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                activeTag === tag
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeTag}
              initial="initial"
              animate="whileInView"
              exit={{ opacity: 0 }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
            >
              {filtered.map((project) => (
                <motion.div key={project.id} variants={childFadeUp}>
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center"
            >
              <p className="text-muted-foreground text-sm">
                No projects found for{" "}
                <span className="text-primary font-medium">{activeTag}</span>.
              </p>
              <button
                onClick={() => setActiveTag("All")}
                className="mt-3 text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-4"
              >
                Clear filter
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
