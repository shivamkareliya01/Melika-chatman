import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { MortgageCalculator } from "@/components/forms/MortgageCalculator";
import { AreaTiles } from "@/components/home/AreaTiles";
import { Consultation } from "@/components/home/Consultation";
import { Hero } from "@/components/home/Hero";
import { LazyMarketCharts } from "@/components/home/LazyMarketCharts";
import { MarketGlance } from "@/components/home/MarketGlance";
import { MeetMelika } from "@/components/home/MeetMelika";
import { Method } from "@/components/home/Method";
import { NeighborhoodGuide } from "@/components/home/NeighborhoodGuide";
import { Reviews } from "@/components/home/Reviews";
import { ListingCarousel } from "@/components/listings/ListingCarousel";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { getFeaturedListings } from "@/data/listings";
import { neighborhoods } from "@/data/neighborhoods";
import { site } from "@/lib/site";

const title = `${site.agentName} | ${site.tagline} in ${site.city}`;
const description = `Find your fit in ${site.city}. Explore homes, neighborhoods and market trends, then book a consultation with ${site.agentName} of ${site.brokerage} and ${site.team}.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = getFeaturedListings();

  return (
    <>
      <Hero />

      {/* Overlaps the hero with large rounded top corners */}
      <div className="relative z-10 -mt-12 rounded-t-[36px] bg-background md:rounded-t-[56px]">
        <section className="pt-14 md:pt-20" aria-label="Market at a glance">
          <MarketGlance />
        </section>

        <section className="section-y" aria-labelledby="featured-title">
          <div className="container-site">
            <SectionHeading
              eyebrow="Featured homes"
              title={
                <span id="featured-title">
                  Homes worth{" "}
                  <span className="serif-accent font-normal text-champagne-deep">
                    a closer look.
                  </span>
                </span>
              }
              aside={
                <Button asChild variant="outline">
                  <Link to="/homes">
                    View all homes <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
            <div className="mt-6 lg:mt-10">
              <ListingCarousel listings={featured} label="Featured sample homes" />
            </div>
          </div>
        </section>

        <section className="bg-ivory section-y" aria-labelledby="areas-title">
          <div className="container-site">
            <SectionHeading
              eyebrow="Find your area"
              title={
                <span id="areas-title">
                  Five places,{" "}
                  <span className="serif-accent font-normal text-champagne-deep">
                    each its own.
                  </span>
                </span>
              }
              intro={`From brick streets near downtown to open sky out west, get to know ${site.metro}.`}
              aside={
                <Button asChild variant="outline">
                  <Link to="/neighborhoods">
                    All neighborhoods <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
            <div className="mt-12 lg:mt-16">
              <AreaTiles areas={neighborhoods} />
            </div>
          </div>
        </section>

        <section className="bg-ivory pb-[72px] lg:pb-[120px]" aria-labelledby="snapshot-title">
          <div className="container-site">
            <SectionHeading
              eyebrow="Market snapshot"
              title={
                <span id="snapshot-title">
                  The numbers,{" "}
                  <span className="serif-accent font-normal text-champagne-deep">made simple.</span>
                </span>
              }
              intro="A quick read on prices, property types and where listings sit."
              aside={
                <Button asChild variant="outline">
                  <Link to="/market">
                    Market details <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
            <Reveal className="mt-12 lg:mt-16">
              <LazyMarketCharts />
            </Reveal>
          </div>
        </section>

        <section className="bg-ivory-deep section-y" aria-labelledby="guide-title">
          <div className="container-site">
            <SectionHeading
              eyebrow="Neighborhood guide"
              title={
                <span id="guide-title">
                  What's nearby,{" "}
                  <span className="serif-accent font-normal text-champagne-deep">
                    area by area.
                  </span>
                </span>
              }
              intro="Parks, cafes, commutes and everyday amenities in each part of the metro."
            />
            <div className="mt-10 lg:mt-14">
              <NeighborhoodGuide />
            </div>
          </div>
        </section>

        <section className="section-y" aria-label={`Meet ${site.agentFirstName}`}>
          <MeetMelika />
        </section>

        <section className="bg-ivory section-y" aria-label="The Fit and Savvy method">
          <Method />
        </section>

        <section className="section-y" aria-labelledby="tools-title">
          <div className="container-site">
            <SectionHeading
              eyebrow="Buyer tools"
              title={
                <span id="tools-title">
                  Know your numbers{" "}
                  <span className="serif-accent font-normal text-champagne-deep">
                    before you tour.
                  </span>
                </span>
              }
              intro="Adjust the price, down payment and rate to see an estimated monthly payment."
            />
            <Reveal className="mt-12 lg:mt-16">
              <MortgageCalculator />
            </Reveal>
          </div>
        </section>

        <section className="bg-ivory section-y" aria-label="Client reviews">
          <Reviews />
        </section>

        <Consultation />
      </div>
    </>
  );
}
