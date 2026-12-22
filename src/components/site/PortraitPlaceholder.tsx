import { cn } from "@/lib/utils";

/** Stand-in until a real portrait of Melika is supplied. */
export function PortraitPlaceholder({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label="Placeholder for a portrait of Melika Chatman"
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-ivory-deep text-navy",
        className,
      )}
    >
      <span className={cn("serif-accent leading-none", compact ? "text-2xl" : "text-[7rem] md:text-[9rem]")}>
        MC
      </span>
      {compact ? null : (
        <span className="sample-tag absolute bottom-5 left-5">Portrait goes here</span>
      )}
    </div>
  );
}
