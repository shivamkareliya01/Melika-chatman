import { createFileRoute } from "@tanstack/react-router";
import { MortgageCalculator } from "@/components/forms/MortgageCalculator";
import { LazyMarketCharts } from "@/components/home/LazyMarketCharts";
import { MarketGlance } from "@/components/home/MarketGlance";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { PageIntro } from "@/components/site/PageIntro";
import { pageImages } from "@/lib/media";
import { SectionHeading } from "@/components/site/SectionHeading";
import { site } from "@/lib/site";

const title = `${site.city} housing market | ${site.agentName}`;
const description = `A simple read on the ${site.city} housing market: prices, active listings, property types and price ranges, shown with sample data.`;

export const Route = createFileRoute("/market")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MarketPage,
});

function MarketPage() {
  return (
    <>
      <PageIntro
        eyebrow="Market"
        image={pageImages.market}
        title={
          <>
            The {site.city} market,{" "}
            <span className="serif-accent font-normal text-champagne-deep">made simple.</span>
          </>
        }
        intro="Every figure on this page is sample data that shows how market reporting will look once a live source is connected."
      />
      <section className="pt-6 md:pt-10" aria-label="Market at a glance">
        <MarketGlance />
      </section>
      <section className="section-y" aria-label="Market charts">
        <div className="container-site">
          <div className="rounded-[28px] bg-ivory p-4 md:p-6">
            <LazyMarketCharts />
          </div>
        </div>
      </section>
      <section className="bg-ivory section-y" aria-labelledby="market-calc">
        <div className="container-site">
          <SectionHeading
            eyebrow="Buyer tools"
            title={<span id="market-calc">What would a payment look like?</span>}
            intro="Use the calculator to turn a price into an estimated monthly figure."
          />
          <div className="mt-12">
            <MortgageCalculator />
          </div>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
