import type { Listing, PropertyType } from "@/data/listings";

export interface ListingFilters {
  area?: string;
  minPrice?: number;
  maxPrice?: number;
  /** Minimum bedrooms */
  beds?: number;
  /** Minimum bathrooms */
  baths?: number;
  type?: PropertyType;
}

export type ListingSort = "newest" | "price-asc" | "price-desc";

export function filterListings(listings: readonly Listing[], filters: ListingFilters): Listing[] {
  return listings.filter((listing) => {
    if (filters.area && listing.areaSlug !== filters.area) return false;
    if (filters.minPrice !== undefined && listing.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && listing.price > filters.maxPrice) return false;
    if (filters.beds !== undefined && listing.beds < filters.beds) return false;
    if (filters.baths !== undefined && listing.baths < filters.baths) return false;
    if (filters.type && listing.type !== filters.type) return false;
    return true;
  });
}

export function sortListings(listings: readonly Listing[], sort: ListingSort): Listing[] {
  const copy = [...listings];
  if (sort === "price-asc") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return copy.sort((a, b) => b.price - a.price);
  return copy.sort((a, b) => b.yearBuilt - a.yearBuilt);
}
