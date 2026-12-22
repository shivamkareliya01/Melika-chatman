import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutGrid, Map as MapIcon } from "lucide-react";
import { useState } from "react";
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingMap } from "@/components/listings/ListingMap";
import { PageIntro } from "@/components/site/PageIntro";
import { pageImages } from "@/lib/media";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getListings, PROPERTY_TYPES, type PropertyType } from "@/data/listings";
import { neighborhoods } from "@/data/neighborhoods";
import { formatPriceShort } from "@/lib/format";
import { filterListings, sortListings, type ListingSort } from "@/lib/listing-filters";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

interface HomesSearch {
  area?: string;
  min?: number;
  max?: number;
  beds?: number;
  baths?: number;
  type?: string;
  sort?: string;
  view?: string;
}

const toNumber = (value: unknown): number | undefined => {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
const toText = (value: unknown): string | undefined =>
  typeof value === "string" && value.length > 0 && value.length < 40 ? value : undefined;

const title = `Homes for sale in ${site.city} | ${site.agentName}`;
const description = `Browse sample homes across ${site.metro}. Filter by price, beds, baths and property type, in a grid or on a map.`;

export const Route = createFileRoute("/homes/")({
  validateSearch: (search: Record<string, unknown>): HomesSearch => {
    const out: HomesSearch = {};
    const area = toText(search["area"]);
    const min = toNumber(search["min"]);
    const max = toNumber(search["max"]);
    const beds = toNumber(search["beds"]);
    const baths = toNumber(search["baths"]);
    const type = toText(search["type"]);
    const sort = toText(search["sort"]);
    const view = toText(search["view"]);
    if (area) out.area = area;
    if (min) out.min = min;
    if (max) out.max = max;
    if (beds) out.beds = beds;
    if (baths) out.baths = baths;
    if (type) out.type = type;
    if (sort) out.sort = sort;
    if (view) out.view = view;
    return out;
  },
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
  component: HomesPage,
});

const ANY = "any";
const PRICE_STEPS = [200000, 300000, 400000, 500000, 600000, 750000, 1000000];
const SORTS: { value: ListingSort; label: string }[] = [
  { value: "newest", label: "Newest build" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const triggerClass =
  "h-12 rounded-full border-input bg-background px-5 text-[0.9375rem] font-semibold shadow-none hover:border-foreground/50 focus:ring-0 focus-visible:outline-2 focus-visible:outline-champagne-deep";

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="min-w-0">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className={triggerClass}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function HomesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const type = PROPERTY_TYPES.find((t) => t === search.type) as PropertyType | undefined;
  const sort: ListingSort = SORTS.find((s) => s.value === search.sort)?.value ?? "newest";
  const view = search.view === "map" ? "map" : "grid";
  const area = neighborhoods.find((n) => n.slug === search.area);

  const results = sortListings(
    filterListings(getListings(), {
      ...(area ? { area: area.slug } : {}),
      ...(search.min ? { minPrice: search.min } : {}),
      ...(search.max ? { maxPrice: search.max } : {}),
      ...(search.beds ? { beds: search.beds } : {}),
      ...(search.baths ? { baths: search.baths } : {}),
      ...(type ? { type } : {}),
    }),
    sort,
  );

  const update = (key: keyof HomesSearch, value: string | number | undefined) => {
    setSelectedId(null);
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const next: HomesSearch = { ...prev };
        delete next[key];
        if (value !== undefined) Object.assign(next, { [key]: value });
        return next;
      },
    });
  };
  const pick = (key: keyof HomesSearch, numeric: boolean) => (value: string) =>
    update(key, value === ANY ? undefined : numeric ? Number(value) : value);

  const hasFilters = Boolean(area || search.min || search.max || search.beds || search.baths || type);
  const priceOptions = (prefix: string) => [
    { value: ANY, label: `No ${prefix}` },
    ...PRICE_STEPS.map((p) => ({ value: String(p), label: formatPriceShort(p) })),
  ];

  return (
    <>
      <PageIntro
        eyebrow="Homes"
        image={pageImages.homes}
        title={
          <>
            Search homes in <span className="serif-accent font-normal text-champagne-deep">{site.city}.</span>
          </>
        }
        intro="These are sample listings that show how search will work once a live feed is connected."
      />

      <section className="container-site py-10 md:py-14" aria-label="Search results">
        <form
          role="search"
          aria-label="Filter homes"
          onSubmit={(e) => e.preventDefault()}
          className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6"
        >
          <FilterSelect
            label="Neighborhood"
            value={area?.slug ?? ANY}
            onChange={pick("area", false)}
            options={[{ value: ANY, label: "All areas" }, ...neighborhoods.map((n) => ({ value: n.slug, label: n.name }))]}
          />
          <FilterSelect label="Min price" value={search.min ? String(search.min) : ANY} onChange={pick("min", true)} options={priceOptions("min")} />
          <FilterSelect label="Max price" value={search.max ? String(search.max) : ANY} onChange={pick("max", true)} options={priceOptions("max")} />
          <FilterSelect
            label="Beds"
            value={search.beds ? String(search.beds) : ANY}
            onChange={pick("beds", true)}
            options={[{ value: ANY, label: "Any" }, ...[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+ beds` }))]}
          />
          <FilterSelect
            label="Baths"
            value={search.baths ? String(search.baths) : ANY}
            onChange={pick("baths", true)}
            options={[{ value: ANY, label: "Any" }, ...[1, 2, 3, 4].map((n) => ({ value: String(n), label: `${n}+ baths` }))]}
          />
          <FilterSelect
            label="Property type"
            value={type ?? ANY}
            onChange={pick("type", false)}
            options={[{ value: ANY, label: "All types" }, ...PROPERTY_TYPES.map((t) => ({ value: t, label: t }))]}
          />
        </form>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
          <div className="min-w-0">
            <p className="text-lg font-bold tracking-tight" role="status" aria-live="polite">
              {results.length} {results.length === 1 ? "home" : "homes"}
              {area ? ` in ${area.name}` : ""}
            </p>
            {hasFilters ? (
              <Link to="/homes" search={{ ...(view === "map" ? { view } : {}) }} replace resetScroll={false} className="text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground">
                Clear filters
              </Link>
            ) : (
              <p className="text-sm text-muted-foreground">Sample listings</p>
            )}
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-52">
              <FilterSelect label="Sort by" value={sort} onChange={(v) => update("sort", v === "newest" ? undefined : v)} options={SORTS} />
            </div>
            <div role="group" aria-label="View" className="flex h-12 items-center rounded-full border border-input p-1">
              {(
                [
                  { value: "grid", label: "Grid", Icon: LayoutGrid },
                  { value: "map", label: "Map", Icon: MapIcon },
                ] as const
              ).map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={view === value}
                  onClick={() => update("view", value === "grid" ? undefined : value)}
                  className={cn(
                    "inline-flex h-full items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-300",
                    view === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-[20px] bg-ivory px-6 py-20 text-center">
            <h2 className="text-2xl font-bold tracking-tight">No homes match those filters.</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Try widening the price range or choosing a different area.
            </p>
            <Button asChild className="mt-8">
              <Link to="/homes" replace resetScroll={false}>
                Clear filters
              </Link>
            </Button>
          </div>
        ) : view === "grid" ? (
          <ul className="mt-8 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 md:gap-x-6">
            {results.map((listing) => (
              <li key={listing.id}>
                <ListingCard listing={listing} className="bg-ivory/60" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
            <div className="order-2 lg:order-1 lg:max-h-[760px] lg:overflow-y-auto lg:pr-2">
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {results.map((listing) => (
                  <li
                    key={listing.id}
                    onMouseEnter={() => setActiveId(listing.id)}
                    onMouseLeave={() => setActiveId(null)}
                  >
                    <ListingCard listing={listing} className="bg-ivory/60" highlighted={listing.id === selectedId} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 h-[460px] lg:order-2 lg:sticky lg:top-28 lg:h-[760px]">
              <ListingMap
                listings={results}
                activeId={activeId}
                onActiveChange={setActiveId}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
