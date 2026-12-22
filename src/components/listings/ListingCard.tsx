import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import type { Listing } from "@/data/listings";
import { formatBaths, formatNumber, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SaveButton } from "./SaveButton";

export function ListingFacts({ listing, className }: { listing: Listing; className?: string }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9375rem] text-muted-foreground",
        className,
      )}
    >
      <li>
        <span className="font-semibold text-foreground">{listing.beds}</span> beds
      </li>
      <li aria-hidden="true" className="h-3 w-px bg-border" />
      <li>
        <span className="font-semibold text-foreground">{formatBaths(listing.baths)}</span> baths
      </li>
      <li aria-hidden="true" className="h-3 w-px bg-border" />
      <li>
        <span className="font-semibold text-foreground">{formatNumber(listing.sqft)}</span> sq ft
      </li>
    </ul>
  );
}

export function ListingCard({
  listing,
  className,
  highlighted = false,
}: {
  listing: Listing;
  className?: string;
  highlighted?: boolean;
}) {
  const cover = listing.photos[0];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[20px] bg-card p-2.5 pb-5 hover-lift",
        highlighted && "shadow-lift",
        className,
      )}
    >
      <div className="zoom-frame relative aspect-[4/3] bg-ivory-deep">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
          />
        ) : null}
        <span className="sample-tag absolute top-3 left-3">Sample listing</span>
        <SaveButton id={listing.id} title={listing.title} className="absolute top-3 right-3 z-10" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-5">
        <p className="text-2xl font-bold tracking-tight">{formatPrice(listing.price)}</p>
        <ListingFacts listing={listing} className="mt-2" />
        <h3 className="mt-4 text-[1.0625rem] leading-snug font-semibold tracking-tight">
          <Link
            to="/homes/$id"
            params={{ id: listing.id }}
            className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-champagne-deep"
          >
            {listing.title}
          </Link>
        </h3>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          {listing.areaName} · {listing.type}
        </p>
        <p className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-champagne-deep">
          <Play className="size-3.5" aria-hidden="true" /> Home tour available
        </p>
      </div>
    </article>
  );
}
