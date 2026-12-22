import type { ReactNode } from "react";

/** Top block for inner pages; clears the fixed header. */
export function PageIntro({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-ivory pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="container-site">
        <p className="eyebrow mb-4 text-champagne-deep">{eyebrow}</p>
        <h1 className="max-w-3xl text-[36px] leading-[1.06] font-bold tracking-[-0.035em] md:text-[56px]">
          {title}
        </h1>
        {intro ? <p className="mt-6 max-w-2xl text-muted-foreground">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
