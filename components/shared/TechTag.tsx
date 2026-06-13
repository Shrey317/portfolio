import { cn } from "@/lib/utils";

interface TechTagProps {
  children: React.ReactNode;
  className?: string;
}

export function TechTag({ children, className }: TechTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        "border border-primary/25 bg-primary/10 text-primary",
        "transition-colors hover:bg-primary/20",
        className
      )}
    >
      {children}
    </span>
  );
}
