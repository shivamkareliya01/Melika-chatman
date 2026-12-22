import { Counter } from "@/components/site/Counter";
import { Reveal } from "@/components/site/Reveal";
import { marketGlance } from "@/data/market";
import { formatNumber, formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export function MarketGlance({ heading = true }: { heading?: boolean }) {
  return (
    <div className="container-site">
      {heading ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="eyebrow text-champagne-deep">{site.city} market at a glance</h2>
          <span className="sample-tag">Sample data</span>
        </div>
      ) : null}
      <dl className="mt-8 grid gap-px overflow-hidden rounded-[20px] bg-border md:grid-cols-3">
        {marketGlance.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="bg-background px-6 py-8 md:px-10 md:py-11">
            <dd className="text-[40px] leading-none font-bold tracking-[-0.035em] md:text-[56px]">
              <Counter value={stat.value} format={stat.format === "currency" ? formatPrice : formatNumber} />
            </dd>
            <dt className="mt-4 text-muted-foreground">{stat.label}</dt>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
