import { Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import type { Listing } from "@/data/listings";
import { neighborhoods } from "@/data/neighborhoods";
import { formatPrice, formatPriceShort } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ListingFacts } from "./ListingCard";

interface ListingMapProps {
  listings: Listing[];
  activeId: string | null;
  onActiveChange: (id: string | null) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

/** A drawn, not-to-scale map: sample listings have no real coordinates. */
export function ListingMap({ listings, activeId, onActiveChange, selectedId, onSelect }: ListingMapProps) {
  const selected = listings.find((l) => l.id === selectedId) ?? null;
  return (
    <div className="relative h-full min-h-[460px] overflow-hidden rounded-[20px] bg-ivory">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g fill="none" stroke="var(--background)" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <path d="M-5 62 C 20 60, 40 66, 60 63 S 90 58, 105 61" strokeWidth="10" vectorEffect="non-scaling-stroke" />
          <path d="M57 -5 C 58 20, 54 40, 56 62 S 60 90, 58 105" strokeWidth="10" vectorEffect="non-scaling-stroke" />
          <path d="M-5 30 C 15 26, 30 40, 48 44 S 80 30, 105 34" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          <path d="M28 -5 C 30 20, 26 50, 30 105" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          <path d="M-5 84 C 30 80, 70 88, 105 82" strokeWidth="5" vectorEffect="non-scaling-stroke" />
          <path d="M80 -5 C 78 30, 84 70, 82 105" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </g>
        <g fill="var(--ivory-deep)">
          <path d="M33 27 C 38 22, 46 24, 47 30 C 48 36, 42 40, 36 38 C 31 36, 30 31, 33 27 Z" />
          <path d="M84 8 C 90 6, 95 10, 93 15 C 91 19, 85 18, 83 14 C 82 11, 82 9, 84 8 Z" />
          <path d="M8 44 C 12 42, 15 45, 13 48 C 11 50, 7 49, 7 46 Z" />
        </g>
      </svg>

      {neighborhoods.map((area) => (
        <span
          key={area.slug}
          aria-hidden="true"
          className="eyebrow pointer-events-none absolute -translate-x-1/2 text-[0.625rem] whitespace-nowrap text-muted-foreground/80"
          style={{ left: `${area.map.x}%`, top: `calc(${area.map.y}% + 30px)` }}
        >
          {area.name}
        </span>
      ))}

      <ul aria-label="Homes on the map">
        {listings.map((listing) => {
          const active = listing.id === activeId || listing.id === selectedId;
          return (
            <li
              key={listing.id}
              className={cn("absolute -translate-x-1/2 -translate-y-1/2", active ? "z-20" : "z-10")}
              style={{ left: `${listing.map.x}%`, top: `${listing.map.y}%` }}
            >
              <button
                type="button"
                onClick={() => onSelect(listing.id === selectedId ? null : listing.id)}
                onMouseEnter={() => onActiveChange(listing.id)}
                onMouseLeave={() => onActiveChange(null)}
                onFocus={() => onActiveChange(listing.id)}
                onBlur={() => onActiveChange(null)}
                aria-pressed={listing.id === selectedId}
                aria-label={`${listing.title}, ${listing.areaName}, ${formatPrice(listing.price)}`}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-bold tabular-nums transition-[background-color,color,transform,border-color] duration-300",
                  active
                    ? "scale-110 border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-foreground",
                )}
              >
                {formatPriceShort(listing.price)}
              </button>
            </li>
          );
        })}
      </ul>

      <span className="sample-tag absolute top-4 left-4">Illustrative map · not to scale</span>

      {selected ? (
        <div className="absolute inset-x-3 bottom-3 z-30 flex gap-4 rounded-[20px] bg-background p-3 sm:left-auto sm:w-[380px]" role="region" aria-label="Selected home">
          {selected.photos[0] ? (
            <img src={selected.photos[0].src} alt={selected.photos[0].alt} loading="lazy" className="h-24 w-28 shrink-0 rounded-[14px] object-cover" />
          ) : null}
          <div className="min-w-0 flex-1 pr-8">
            <p className="text-lg font-bold tracking-tight">{formatPrice(selected.price)}</p>
            <p className="truncate text-sm font-semibold">{selected.title}</p>
            <ListingFacts listing={selected} className="mt-1 text-sm" />
            <Link
              to="/homes/$id"
              params={{ id: selected.id }}
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
            >
              View home <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <button
            type="button"
            onClick={() => onSelect(null)}
            aria-label="Close selected home"
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-input hover:border-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
