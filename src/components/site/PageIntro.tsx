import type { ReactNode } from "react";

/** Top block for inner pages; clears the fixed header. */
export function PageIntro({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="bg-ivory pt-32 pb-14 md:pt-40 md:pb-20">
      <div className={image ? "container-site grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16" : "container-site"}>
        <div className="min-w-0">
          <p className="eyebrow mb-4 text-champagne-deep">{eyebrow}</p>
          <h1 className="max-w-3xl text-[36px] leading-[1.06] font-bold tracking-[-0.035em] md:text-[56px]">
            {title}
          </h1>
          {intro ? <p className="mt-6 max-w-2xl text-muted-foreground">{intro}</p> : null}
          {children}
        </div>
        {image ? (
          <div className="aspect-[16/9] overflow-hidden rounded-[20px] bg-ivory-deep">
            <img
              src={image.src}
              alt={image.alt}
              fetchPriority="high"
              decoding="async"
              width={1792}
              height={1008}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
