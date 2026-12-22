import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Reviews() {
  return (
    <div className="container-site">
      <SectionHeading
        eyebrow="Client reviews"
        title={
          <>
            In their <span className="serif-accent font-normal text-champagne-deep">own words.</span>
          </>
        }
        aside={<span className="sample-tag">Placeholders</span>}
      />
      <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
        {[0, 1, 2].map((index) => (
          <li key={index}>
            <Reveal delay={index * 0.08} className="flex h-full flex-col rounded-[20px] border border-dashed border-input bg-background p-7 md:p-9">
              <span className="serif-accent text-6xl leading-none text-champagne" aria-hidden="true">
                "
              </span>
              <blockquote className="mt-2 flex-1 text-xl leading-snug font-semibold tracking-tight">
                Client review goes here
              </blockquote>
              <p className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">
                Client name goes here
                <br />
                Bought or sold · Area
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
