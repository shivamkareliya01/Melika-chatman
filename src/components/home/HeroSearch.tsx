import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { neighborhoods } from "@/data/neighborhoods";

const PRICES = [
  { value: "300000", label: "Up to $300K" },
  { value: "400000", label: "Up to $400K" },
  { value: "500000", label: "Up to $500K" },
  { value: "750000", label: "Up to $750K" },
  { value: "1000000", label: "Up to $1M" },
];
const BEDS = ["1", "2", "3", "4", "5"];
const ANY = "any";

const triggerClass =
  "h-auto w-full gap-3 rounded-full border-0 bg-transparent px-5 py-2 text-left text-base font-semibold text-foreground shadow-none hover:bg-ivory focus:ring-0 focus-visible:outline-2 focus-visible:outline-champagne-deep data-[placeholder]:text-foreground [&>span]:line-clamp-none [&>span]:block";

export function HeroSearch() {
  const navigate = useNavigate();
  const [area, setArea] = useState(ANY);
  const [price, setPrice] = useState(ANY);
  const [beds, setBeds] = useState(ANY);

  return (
    <form
      role="search"
      aria-label="Search homes"
      onSubmit={(event) => {
        event.preventDefault();
        void navigate({
          to: "/homes",
          search: {
            ...(area !== ANY ? { area } : {}),
            ...(price !== ANY ? { max: Number(price) } : {}),
            ...(beds !== ANY ? { beds: Number(beds) } : {}),
          },
        });
      }}
      className="grid gap-1 rounded-[28px] bg-background p-2 text-foreground md:grid-cols-[1.3fr_1fr_0.8fr_auto] md:items-center md:rounded-full"
    >
      <div className="min-w-0">
        <span id="search-area" className="sr-only">Neighborhood</span>
        <Select value={area} onValueChange={setArea}>
          <SelectTrigger aria-labelledby="search-area" className={triggerClass}>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-muted-foreground">Neighborhood</span>
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All areas</SelectItem>
            {neighborhoods.map((n) => (
              <SelectItem key={n.slug} value={n.slug}>
                {n.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 md:border-l md:border-border">
        <span id="search-price" className="sr-only">Price</span>
        <Select value={price} onValueChange={setPrice}>
          <SelectTrigger aria-labelledby="search-price" className={triggerClass}>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-muted-foreground">Price</span>
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>Any price</SelectItem>
            {PRICES.map((p) => (
              <SelectItem key={p.value} value={p.value}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 md:border-l md:border-border">
        <span id="search-beds" className="sr-only">Beds</span>
        <Select value={beds} onValueChange={setBeds}>
          <SelectTrigger aria-labelledby="search-beds" className={triggerClass}>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-muted-foreground">Beds</span>
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>Any</SelectItem>
            {BEDS.map((b) => (
              <SelectItem key={b} value={b}>
                {b}+ beds
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <button
        type="submit"
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-colors duration-300 hover:bg-navy-soft"
      >
        <Search className="size-[18px]" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
