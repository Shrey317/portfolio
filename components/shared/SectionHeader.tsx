import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  accent: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  accent,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
        {label}{" "}
        <span className="text-primary font-mono">{"{"}</span>
        <span className="text-primary">&nbsp;{accent}&nbsp;</span>
        <span className="text-primary font-mono">{"}"}</span>
      </h2>
      {description && (
        <p className="mt-3 text-muted-foreground max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
