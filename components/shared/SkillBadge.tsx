"use client";

import { motion } from "framer-motion";
import {
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiPhp,
  SiNodedotjs,
  SiMysql,
  SiGit,
} from "react-icons/si";
import {
  Globe,
  Shield,
  Lock,
  Database,
  LayoutGrid,
  GitBranch,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Skill } from "@/lib/types";

type IconComponent = React.ComponentType<{
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}>;

const ICON_MAP: Record<string, IconComponent> = {
  html5: SiHtml5,
  Css3: SiCss,
  SiCss: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  python: SiPython,
  php: SiPhp,
  nodejs: SiNodedotjs,
  mysql: SiMysql,
  git: SiGit,
  sql: Database,
  api: Globe,
  excel: LayoutGrid,
  agile: GitBranch,
  security: Shield,
  encryption: Lock,
};

const ICON_COLORS: Record<string, string> = {
  html5: "#e34f26",
  css3: "#1572b6",
  javascript: "#f7df1e",
  react: "#61dafb",
  python: "#3776ab",
  php: "#777bb4",
  nodejs: "#339933",
  mysql: "#4479a1",
  git: "#f05032",
  sql: "#06b6d4",
  api: "#06b6d4",
  excel: "#217346",
  agile: "#06b6d4",
  security: "#06b6d4",
  encryption: "#06b6d4",
};

interface SkillBadgeProps {
  skill: Skill;
  className?: string;
}

export function SkillBadge({ skill, className }: SkillBadgeProps) {
  const Icon = ICON_MAP[skill.icon] ?? Globe;
  const color = ICON_COLORS[skill.icon] ?? "#06b6d4";

  return (
    <motion.div
      whileHover={{ scale: 1.07, y: -2 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "group relative flex flex-col items-center gap-2 rounded-xl",
        "border border-border bg-card p-4",
        "hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-default",
        className
      )}
      title={skill.name}
    >
      <Icon size={28} style={{ color }} aria-hidden="true" />
      <span className="text-xs text-muted-foreground text-center leading-tight group-hover:text-foreground transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
}
