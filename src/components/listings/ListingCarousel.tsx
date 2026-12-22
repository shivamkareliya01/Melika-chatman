import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Listing } from "@/data/listings";
import { cn } from "@/lib/utils";
import { ListingCard } from "./ListingCard";

const arrowClass =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-input bg-background text-foreground transition-[border-color,background-color,color] duration-300 hover:border-foreground hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-35";

export function ListingCarousel({ listings, label }: { listings: Listing[]; label: string }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", dragFree: false, duration: 32, skipSnaps: true });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    sync();
    embla.on("select", sync);
    embla.on("reInit", sync);
    return () => {
      embla.off("select", sync);
      embla.off("reInit", sync);
    };
  }, [embla, sync]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") embla?.scrollPrev();
        if (event.key === "ArrowRight") embla?.scrollNext();
      }}
    >
      <div ref={emblaRef} className="-mx-3 overflow-hidden px-3 py-6 md:-mx-4 md:px-4">
        <ul className="flex touch-pan-y gap-4 md:gap-6">
          {listings.map((listing, index) => (
            <li
              key={listing.id}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${listings.length}`}
              className={cn("min-w-0 shrink-0 grow-0 basis-[86%] sm:basis-[58%] lg:basis-[calc((100%-3rem)/3)]")}
            >
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <button type="button" className={arrowClass} onClick={() => embla?.scrollPrev()} disabled={!canPrev} aria-label="Previous homes">
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" className={arrowClass} onClick={() => embla?.scrollNext()} disabled={!canNext} aria-label="Next homes">
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
