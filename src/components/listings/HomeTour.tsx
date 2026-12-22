import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ListingPhoto } from "@/data/listings";
import { cn } from "@/lib/utils";

const round =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-navy-foreground/35 hover:border-navy-foreground";

/** Full-screen, room-by-room walkthrough of a home's photos. */
export function HomeTour({ title, photos }: { title: string; photos: ListingPhoto[] }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(0);
  const current = photos[index] ?? photos[0];
  if (!current) return null;
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <Dialog.Root onOpenChange={(open) => open && setIndex(0)}>
      <Dialog.Trigger asChild>
        <Button size="lg">
          <Play aria-hidden="true" /> Take the home tour
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[60] flex flex-col gap-4 bg-navy p-4 text-navy-foreground md:p-8"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="min-w-0 text-lg font-bold tracking-tight">
              {title}
            </Dialog.Title>
            <Dialog.Close className={round} aria-label="Close tour">
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div
            className="relative min-h-0 flex-1"
            onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? 0)}
            onTouchEnd={(event) => {
              const moved = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current;
              if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
            }}
          >
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              className="absolute inset-0 h-full w-full object-contain animate-in fade-in-0 duration-500"
            />
          </div>

          <p className="text-center" aria-live="polite">
            <span className="font-bold">{current.room}</span>
            <span className="text-navy-muted">
              {" "}
              · {index + 1} of {photos.length} · Illustrative photo
            </span>
          </p>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              className={round}
              onClick={() => step(-1)}
              aria-label="Previous room"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <ul className="flex min-w-0 gap-2 overflow-x-auto no-scrollbar">
              {photos.map((photo, i) => (
                <li key={photo.src}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index ? "true" : undefined}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap",
                      i === index
                        ? "border-navy-foreground bg-navy-foreground text-navy"
                        : "border-navy-foreground/30 hover:border-navy-foreground",
                    )}
                  >
                    {photo.room}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className={round} onClick={() => step(1)} aria-label="Next room">
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
