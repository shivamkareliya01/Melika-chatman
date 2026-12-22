import { ClientOnly } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ReactNode } from "react";
import { medianPriceTrend, priceRangeMix, propertyTypeMix } from "@/data/market";
import { formatPrice, formatPriceShort } from "@/lib/format";

const NAVY = "var(--navy)";
const CHAMPAGNE = "var(--champagne)";
const GRID = "var(--border)";
const MUTED = "var(--muted-foreground)";
const DONUT = ["var(--navy)", "var(--champagne)", "var(--chart-3)", "var(--chart-4)"];
const tick = { fill: MUTED, fontSize: 12, fontFamily: "var(--font-sans)" };

const tooltipStyle = {
  borderRadius: 14,
  border: "1px solid var(--border)",
  background: "var(--background)",
  color: "var(--foreground)",
  fontSize: 13,
  padding: "8px 12px",
  boxShadow: "none",
};

function ChartCard({ title, note, children, className }: { title: string; note: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`rounded-[20px] bg-background p-6 md:p-8 ${className ?? ""}`}>
      <figcaption className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold tracking-tight">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{note}</p>
        </div>
        <span className="sample-tag">Sample data</span>
      </figcaption>
      <div className="mt-6">{children}</div>
    </figure>
  );
}

const Skeleton = ({ height }: { height: number }) => (
  <div style={{ height }} className="rounded-2xl bg-ivory" aria-hidden="true" />
);

export function MarketCharts() {
  const first = medianPriceTrend[0]?.price ?? 0;
  const last = medianPriceTrend.at(-1)?.price ?? 0;

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ChartCard title="Median price" note="Past 12 months" className="lg:col-span-3">
        <p className="sr-only">
          Sample line chart: the median price moves from {formatPrice(first)} in January to {formatPrice(last)} in December.
        </p>
        <ClientOnly fallback={<Skeleton height={300} />}>
          <div aria-hidden="true" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={medianPriceTrend} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke={GRID} vertical={false} />
                <XAxis dataKey="month" tick={tick} tickLine={false} axisLine={false} tickMargin={12} />
                <YAxis
                  tick={tick}
                  tickLine={false}
                  axisLine={false}
                  width={52}
                  domain={[270000, 330000]}
                  tickFormatter={(v: number) => formatPriceShort(v)}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ stroke: CHAMPAGNE, strokeWidth: 1 }}
                  formatter={(v: number) => [formatPrice(v), "Median price"]}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke={NAVY}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: CHAMPAGNE, stroke: "var(--background)", strokeWidth: 2 }}
                  animationDuration={700}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ClientOnly>
      </ChartCard>

      <ChartCard title="Property types" note="Share of active listings">
        <div className="grid items-center gap-6 sm:grid-cols-[160px_1fr] lg:grid-cols-1 xl:grid-cols-[160px_1fr]">
          <ClientOnly fallback={<Skeleton height={160} />}>
            <div aria-hidden="true" className="mx-auto h-40 w-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={propertyTypeMix}
                    dataKey="share"
                    nameKey="type"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={2}
                    stroke="none"
                    startAngle={90}
                    endAngle={-270}
                    animationDuration={700}
                  >
                    {propertyTypeMix.map((entry, index) => (
                      <Cell key={entry.type} fill={DONUT[index % DONUT.length] ?? NAVY} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number, name: string) => [`${v}%`, name]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ClientOnly>
          <ul className="space-y-2.5 text-[0.9375rem]">
            {propertyTypeMix.map((entry, index) => (
              <li key={entry.type} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: DONUT[index % DONUT.length] }} aria-hidden="true" />
                  {entry.type}
                </span>
                <span className="font-semibold tabular-nums">{entry.share}%</span>
              </li>
            ))}
          </ul>
        </div>
      </ChartCard>

      <ChartCard title="Price ranges" note="Active listings by price" className="lg:col-span-2">
        <ul className="sr-only">
          {priceRangeMix.map((entry) => (
            <li key={entry.range}>
              {entry.range}: {entry.listings} sample listings
            </li>
          ))}
        </ul>
        <ClientOnly fallback={<Skeleton height={240} />}>
          <div aria-hidden="true" style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priceRangeMix} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} barCategoryGap="28%">
                <CartesianGrid stroke={GRID} vertical={false} />
                <XAxis dataKey="range" tick={tick} tickLine={false} axisLine={false} tickMargin={12} interval={0} />
                <YAxis tick={tick} tickLine={false} axisLine={false} width={36} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: "var(--ivory)" }}
                  formatter={(v: number) => [v, "Listings"]}
                />
                <Bar dataKey="listings" fill={NAVY} radius={[10, 10, 0, 0]} animationDuration={700} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ClientOnly>
      </ChartCard>
    </div>
  );
}
