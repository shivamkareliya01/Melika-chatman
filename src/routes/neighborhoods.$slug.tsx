import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GuideCards } from "@/components/home/NeighborhoodGuide";
import { ListingCard } from "@/components/listings/ListingCard";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { Button } from "@/components/ui/button";
import { getListingsByArea } from "@/data/listings";
import { getNeighborhood } from "@/data/neighborhoods";
import { site } from "@/lib/site";

export const Route = createFileRoute("/neighborhoods/$slug")({
  loader: ({ params }) => {
    const area = getNeighborhood(params.slug);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: `Neighborhood not found | ${site.agentName}` }, { name: "robots", content: "noindex" }] };
    }
    const { area } = loaderData;
    const title = `${area.name}, ${site.city} | ${site.agentName}`;
    const description = (area.overview[0] ?? area.line).slice(0, 158);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: AreaNotFound,
  errorComponent: AreaError,
  component: NeighborhoodPage,
});

function AreaNotFound() {
  return (
    <section className="container-site pt-40 pb-28 text-center">
      <h1 className="type-section">That neighborhood isn't in the guide yet.</h1>
      <Button asChild className="mt-8">
        <Link to="/neighborhoods">All neighborhoods</Link>
      </Button>
    </section>
  );
}

function AreaError({ reset }: ErrorComponentProps) {
  return (
    <section className="container-site pt-40 pb-28 text-center">
      <h1 className="type-section">This page didn't load.</h1>
      <Button className="mt-8" onClick={() => reset()}>
        Try again
      </Button>
    </section>
  );
}

function NeighborhoodPage() {
  const { area } = Route.useLoaderData();
  const homes = getListingsByArea(area.slug);

  return (
    <>
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-navy pt-32 pb-14 text-background md:pb-20">
        <img
          src={area.image}
          alt={area.imageAlt}
          fetchPriority="high"
          decoding="async"
          width={1536}
          height={1152}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/60 via-navy/25 to-navy/90" />
        <div className="container-site">
          <Link to="/neighborhoods" className="inline-flex items-center gap-2 text-sm font-semibold text-background/85 hover:text-background">
            <ArrowLeft className="size-4" aria-hidden="true" /> All neighborhoods
          </Link>
          <h1 className="type-display mt-5">{area.name}</h1>
          <p className="serif-accent mt-3 text-2xl text-background/90 md:text-3xl">{area.line}</p>
        </div>
      </section>

      <section className="container-site section-y" aria-labelledby="overview-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-4 text-champagne-deep">Overview</p>
            <h2 id="overview-title" className="type-section">Getting to know {area.name}</h2>
            <div className="mt-7 max-w-xl space-y-5 text-muted-foreground">
              {area.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ul className="grid content-start gap-px overflow-hidden rounded-[20px] bg-border sm:grid-cols-2 lg:grid-cols-1">
            {area.highlights.map((item, index) => (
              <li key={item} className="flex items-baseline gap-5 bg-background py-5 pr-4">
                <span className="serif-accent text-xl text-champagne-deep" aria-hidden="true">0{index + 1}</span>
                <span className="text-lg font-semibold tracking-tight">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory section-y" aria-labelledby="amenities-title">
        <div className="container-site">
          <p className="eyebrow mb-4 text-champagne-deep">Amenities</p>
          <h2 id="amenities-title" className="type-section">What's nearby</h2>
          <div className="mt-10 lg:mt-14">
            <GuideCards area={area} />
          </div>
        </div>
      </section>

      <section className="container-site section-y" aria-labelledby="homes-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-champagne-deep">Homes</p>
            <h2 id="homes-title" className="type-section">Homes in {area.name}</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/homes" search={{ area: area.slug }}>
              Search {area.name} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {homes.length > 0 ? (
          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map((listing) => (
              <li key={listing.id}>
                <ListingCard listing={listing} className="bg-ivory/60" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-[20px] bg-ivory p-10 text-muted-foreground">No sample homes in this area yet.</p>
        )}
      </section>

      <ConsultationCta />
    </>
  );
}
