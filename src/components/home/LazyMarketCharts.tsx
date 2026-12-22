import { useInView } from "framer-motion";
import { lazy, Suspense, useRef } from "react";

const MarketCharts = lazy(() =>
  import("./MarketCharts").then((module) => ({ default: module.MarketCharts })),
);

/** The chart library is large, so it is fetched only when the charts are near. */
export function LazyMarketCharts() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const space = <div className="min-h-[760px] rounded-[20px] bg-background" />;
  return (
    <div ref={ref}>{near ? <Suspense fallback={space}>{<MarketCharts />}</Suspense> : space}</div>
  );
}
