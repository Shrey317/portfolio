"use client";

import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TechTag } from "@/components/shared/TechTag";
import { cardHover, childFadeUp } from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const GRADIENT_VARIANTS = [
  "from-primary/20 via-primary/5 to-transparent",
  "from-violet-500/20 via-violet-500/5 to-transparent",
  "from-emerald-500/20 via-emerald-500/5 to-transparent",
  "from-amber-500/20 via-amber-500/5 to-transparent",
];

function getGradient(id: string): string {
  const hash = id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return GRADIENT_VARIANTS[hash % GRADIENT_VARIANTS.length];
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const gradient = getGradient(project.id);

  return (
    <motion.article
      variants={childFadeUp}
      whileHover={cardHover}
      className={cn(
        "group relative flex flex-col rounded-xl overflow-hidden",
        "border border-border bg-card",
        "hover:border-primary/30 transition-colors duration-300",
        className
      )}
    >
      {/* Gradient image placeholder */}
      <div
        className={cn(
          "h-44 w-full bg-gradient-to-br",
          gradient,
          "flex items-center justify-center"
        )}
        aria-hidden="true"
      >
        <div className="w-10 h-10 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center">
          <span className="text-primary text-lg font-bold">
            {project.name.charAt(0)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="text-base font-semibold leading-snug group-hover:text-primary transition-colors">
          {project.name}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </div>

        {/* Action buttons */}
        {(project.liveUrl ?? project.repoUrl) && (
          <div className="flex gap-2 pt-1">
            {project.liveUrl && (
              <Button size="sm" asChild>
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={13} className="mr-1.5" aria-hidden="true" />
                  Live
                </Link>
              </Button>
            )}
            {project.repoUrl && (
              <Button size="sm" variant="outline" asChild>
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={13} className="mr-1.5" aria-hidden="true" />
                  Code
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
