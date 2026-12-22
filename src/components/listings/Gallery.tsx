import { useState } from "react";
import type { ListingPhoto } from "@/data/listings";
import { cn } from "@/lib/utils";

export function Gallery({ photos }: { photos: ListingPhoto[] }) {
  const [index, setIndex] = useState(0);
  const current = photos[index] ?? photos[0];
  if (!current) return null;
  return (
    <div
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") setIndex((i) => (i + 1) % photos.length);
        if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + photos.length) % photos.length);
      }}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-ivory-deep">
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          width={1536}
          height={1024}
          className="h-full w-full object-cover animate-in fade-in-0 duration-500"
        />
        <span className="sample-tag absolute top-4 left-4">Sample listing</span>
        <span
          className="absolute right-4 bottom-4 rounded-full bg-navy/70 px-3 py-1 text-sm font-semibold text-background backdrop-blur-sm"
          aria-live="polite"
        >
          {current.room} · {index + 1} / {photos.length}
        </span>
      </div>
      <ul className="mt-3 grid grid-cols-5 gap-2 md:gap-3">
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${photo.alt}`}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "block aspect-[3/2] w-full overflow-hidden rounded-[12px] transition-opacity duration-300 md:rounded-[16px]",
                i === index
                  ? "outline-2 outline-offset-2 outline-primary"
                  : "opacity-70 hover:opacity-100",
              )}
            >
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
