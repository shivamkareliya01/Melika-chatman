import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { MortgageCalculator } from "@/components/forms/MortgageCalculator";
import { TourForm } from "@/components/forms/TourForm";
import { HomeTour } from "@/components/listings/HomeTour";
import { Gallery } from "@/components/listings/Gallery";
import { ListingCard } from "@/components/listings/ListingCard";
import { SaveButton } from "@/components/listings/SaveButton";
import { Button } from "@/components/ui/button";
import { getListing, getListingsByArea } from "@/data/listings";
import { formatBaths, formatNumber, formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const Route = createFileRoute("/homes/$id")({
  loader: ({ params }) => {
    const listing = getListing(params.id);
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Home not found | ${site.agentName}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { listing } = loaderData;
    const title = `${listing.title}, ${listing.areaName} | ${site.agentName}`;
    const description =
      `Sample listing: ${listing.beds} beds, ${formatBaths(listing.baths)} baths, ${formatNumber(listing.sqft)} sq ft in ${listing.areaName}. ${listing.description}`.slice(
        0,
        158,
      );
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
  notFoundComponent: HomeNotFound,
  errorComponent: HomeError,
  component: HomeDetails,
});

function HomeNotFound() {
  return (
    <section className="container-site pt-40 pb-28 text-center">
      <h1 className="type-section">That home isn't listed.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        It may have been removed. Browse the current homes instead.
      </p>
      <Button asChild className="mt-8">
        <Link to="/homes">View all homes</Link>
      </Button>
    </section>
  );
}

function HomeError({ reset }: ErrorComponentProps) {
  return (
    <section className="container-site pt-40 pb-28 text-center">
      <h1 className="type-section">This home didn't load.</h1>
      <Button className="mt-8" onClick={() => reset()}>
        Try again
      </Button>
    </section>
  );
}

function HomeDetails() {
  const { listing } = Route.useLoaderData();
  const nearby = getListingsByArea(listing.areaSlug)
    .filter((l) => l.id !== listing.id)
    .slice(0, 3);

  const facts: { label: string; value: string }[] = [
    { label: "Bedrooms", value: String(listing.beds) },
    { label: "Bathrooms", value: formatBaths(listing.baths) },
    { label: "Living area", value: `${formatNumber(listing.sqft)} sq ft` },
    { label: "Property type", value: listing.type },
    { label: "Year built", value: String(listing.yearBuilt) },
    { label: "Lot", value: listing.lot },
    { label: "Parking", value: listing.parking },
    { label: "Price per sq ft", value: formatPrice(listing.price / listing.sqft) },
  ];

  return (
    <div className="pt-28 md:pt-32">
      <div className="container-site">
        <Link
          to="/homes"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All homes
        </Link>

        <header className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="eyebrow text-champagne-deep">
              <Link
                to="/neighborhoods/$slug"
                params={{ slug: listing.areaSlug }}
                className="underline-offset-4 hover:underline"
              >
                {listing.areaName}
              </Link>{" "}
              · {listing.type}
            </p>
            <h1 className="mt-3 max-w-3xl text-[32px] leading-[1.08] font-bold tracking-[-0.035em] md:text-[48px]">
              {listing.title}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold tracking-tight md:text-4xl">
              {formatPrice(listing.price)}
            </p>
            <SaveButton id={listing.id} title={listing.title} className="border border-input" />
          </div>
        </header>

        <div className="mt-6 flex flex-wrap gap-3">
          <HomeTour title={listing.title} photos={listing.photos} />
          <Button asChild size="lg" variant="outline">
            <a href="#tour-title">Request an in-person tour</a>
          </Button>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <div className="min-w-0">
            <Gallery key={listing.id} photos={listing.photos} />

            <section className="mt-14" aria-labelledby="facts-title">
              <h2 id="facts-title" className="text-2xl font-bold tracking-tight">
                Facts
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-border md:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-background p-5">
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd className="mt-1 text-lg font-bold tracking-tight">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-14" aria-labelledby="about-title">
              <h2 id="about-title" className="text-2xl font-bold tracking-tight">
                About this home
              </h2>
              <p className="mt-5 max-w-2xl text-muted-foreground">{listing.description}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {listing.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full bg-ivory px-4 py-2 text-[0.9375rem] font-medium"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm text-muted-foreground">
                Sample listing for illustration. This is not a real property and has no address.
              </p>
            </section>

            <section className="mt-14" aria-labelledby="calc-title">
              <h2 id="calc-title" className="text-2xl font-bold tracking-tight">
                Payment calculator
              </h2>
              <div className="mt-6">
                <MortgageCalculator initialPrice={listing.price} compact />
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="tour-title">
            <div className="rounded-[24px] border border-border p-6 md:p-8">
              <h2 id="tour-title" className="scroll-mt-32 text-2xl font-bold tracking-tight">
                Request a Tour
              </h2>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                {site.agentFirstName} will follow up to arrange a time.
              </p>
              <div className="mt-7">
                <TourForm listingId={listing.id} listingTitle={listing.title} />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {nearby.length > 0 ? (
        <section className="mt-20 bg-ivory section-y" aria-labelledby="nearby-title">
          <div className="container-site">
            <h2 id="nearby-title" className="type-section">
              More homes in {listing.areaName}
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((item) => (
                <li key={item.id}>
                  <ListingCard listing={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <div className="h-20" />
      )}
    </div>
  );
}
