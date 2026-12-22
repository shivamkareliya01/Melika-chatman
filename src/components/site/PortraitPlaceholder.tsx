import { portraitStandIn } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Stand-in picture until a real portrait of Melika is supplied. */
export function PortraitPlaceholder({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-ivory-deep", className)}>
      <img
        src={portraitStandIn.src}
        alt={compact ? "" : portraitStandIn.alt}
        loading={compact ? "eager" : "lazy"}
        decoding="async"
        width={1152}
        height={1440}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
