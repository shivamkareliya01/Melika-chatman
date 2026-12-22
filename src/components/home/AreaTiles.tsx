import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { Neighborhood } from "@/data/neighborhoods";
import { cn } from "@/lib/utils";

export function AreaTile({ area, large = false, className }: { area: Neighborhood; large?: boolean; className?: string }) {
  return (
    <Link
      to="/neighborhoods/$slug"
      params={{ slug: area.slug }}
      className={cn("zoom-frame group relative block h-full min-h-[240px] bg-navy text-background", className)}
    >
      <img
        src={area.image}
        alt={area.imageAlt}
        loading="lazy"
        decoding="async"
        width={1536}
        height={1152}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/15 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
        <span className="min-w-0">
          <span className={cn("block font-bold tracking-tight", large ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>
            {area.name}
          </span>
          <span className="mt-1 block text-[0.9375rem] text-background/85">{area.line}</span>
        </span>
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

/** One large tile and four smaller ones. */
export function AreaTiles({ areas }: { areas: Neighborhood[] }) {
  const [first, ...rest] = areas;
  if (!first) return null;
  return (
    <div className="grid gap-4 md:gap-5 lg:grid-cols-2">
      <Reveal className="aspect-[4/3] lg:aspect-auto lg:min-h-[620px]">
        <AreaTile area={first} large />
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
        {rest.slice(0, 4).map((area, index) => (
          <Reveal key={area.slug} delay={0.06 * (index + 1)} className="aspect-[4/3] sm:aspect-auto sm:min-h-[300px]">
            <AreaTile area={area} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
