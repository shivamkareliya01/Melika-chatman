import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  aside,
  tone = "light",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="min-w-0 max-w-2xl">
        {eyebrow ? (
          <p className={cn("eyebrow mb-4", dark ? "text-champagne" : "text-champagne-deep")}>{eyebrow}</p>
        ) : null}
        <Tag className={cn("type-section", dark ? "text-navy-foreground" : "text-foreground")}>{title}</Tag>
        {intro ? (
          <p className={cn("mt-5 max-w-xl", dark ? "text-navy-muted" : "text-muted-foreground")}>{intro}</p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
