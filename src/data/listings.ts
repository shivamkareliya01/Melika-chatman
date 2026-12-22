/**
 * SAMPLE LISTINGS
 * ---------------------------------------------------------------------------
 * Every home below is illustrative. Nothing here is a real property, price or
 * address. To go live, replace `getListings` / `getListing` with calls to an
 * MLS / IDX feed that returns the same `Listing` shape — no page or component
 * needs to change.
 */
import { homeImages, interiorImages } from "./images";

export const PROPERTY_TYPES = ["House", "Townhome", "Condo", "New build"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface ListingPhoto {
  src: string;
  alt: string;
}

export interface Listing {
  id: string;
  /** Short descriptive name. Sample listings never carry a street address. */
  title: string;
  areaSlug: string;
  areaName: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: PropertyType;
  yearBuilt: number;
  lot: string;
  parking: string;
  photos: ListingPhoto[];
  description: string;
  features: string[];
  /** Position on the illustrative map, as a percentage of its width / height. */
  map: { x: number; y: number };
  featured: boolean;
}

const interiors = (label: string): ListingPhoto[] => [
  { src: interiorImages.living, alt: `Living room of the ${label} with a stone fireplace and tall windows` },
  { src: interiorImages.kitchen, alt: `Kitchen of the ${label} with a large island and brass pendant lights` },
  { src: interiorImages.bedroom, alt: `Primary bedroom of the ${label} with a garden-view window` },
  { src: interiorImages.bath, alt: `Primary bathroom of the ${label} with a freestanding tub and glass shower` },
];

const listings: Listing[] = [
  {
    id: "modern-farmhouse-edmond",
    title: "Modern farmhouse on a corner lot",
    areaSlug: "edmond",
    areaName: "Edmond",
    price: 585000,
    beds: 4,
    baths: 3.5,
    sqft: 3120,
    type: "House",
    yearBuilt: 2021,
    lot: "0.32 acre",
    parking: "3-car garage",
    photos: [
      { src: homeImages.farmhouse, alt: "White modern farmhouse with a dark metal roof and cedar porch posts" },
      ...interiors("modern farmhouse"),
    ],
    description:
      "Board-and-batten siding, a deep covered porch and an open main floor that runs from the kitchen island to the fireplace. The primary suite sits on the ground level, with three bedrooms and a loft upstairs.",
    features: ["Ground-floor primary suite", "Covered back patio", "Walk-in pantry", "Upstairs loft", "Mudroom with built-ins"],
    map: { x: 66, y: 12 },
    featured: true,
  },
  {
    id: "craftsman-bungalow-paseo",
    title: "Restored 1920s craftsman bungalow",
    areaSlug: "paseo",
    areaName: "Paseo Arts District",
    price: 349000,
    beds: 3,
    baths: 2,
    sqft: 1680,
    type: "House",
    yearBuilt: 1924,
    lot: "0.16 acre",
    parking: "Detached garage",
    photos: [
      { src: homeImages.bungalow, alt: "Sage green craftsman bungalow with a wide front porch and brick columns" },
      ...interiors("craftsman bungalow"),
    ],
    description:
      "Original woodwork and built-ins meet updated wiring, plumbing and a reworked kitchen. The wide front porch looks onto a street shaded by mature trees, a short walk from the galleries.",
    features: ["Original hardwood floors", "Updated kitchen", "Wide front porch", "Fenced back garden", "Detached studio space"],
    map: { x: 49, y: 47 },
    featured: true,
  },
  {
    id: "traditional-brick-edmond",
    title: "Traditional brick two-storey",
    areaSlug: "edmond",
    areaName: "Edmond",
    price: 512000,
    beds: 5,
    baths: 3,
    sqft: 3450,
    type: "House",
    yearBuilt: 2008,
    lot: "0.28 acre",
    parking: "3-car garage",
    photos: [
      { src: homeImages.traditional, alt: "Two-storey red brick home with an arched entry and three-car garage" },
      ...interiors("traditional brick home"),
    ],
    description:
      "A formal entry opens to a two-storey living room with a wall of windows. Five bedrooms, a study off the foyer and a bonus room over the garage give this home room to flex.",
    features: ["Study with French doors", "Bonus room", "Storm shelter", "Sprinkler system", "Covered patio"],
    map: { x: 58, y: 18 },
    featured: true,
  },
  {
    id: "urban-townhome-midtown",
    title: "Three-storey urban townhome",
    areaSlug: "midtown",
    areaName: "Midtown",
    price: 465000,
    beds: 3,
    baths: 2.5,
    sqft: 2050,
    type: "Townhome",
    yearBuilt: 2019,
    lot: "Townhome lot",
    parking: "2-car garage",
    photos: [
      { src: homeImages.townhome, alt: "Row of charcoal brick and wood townhomes with rooftop terraces" },
      ...interiors("urban townhome"),
    ],
    description:
      "Living space on the second floor, bedrooms above and a rooftop terrace with a skyline view. Restaurants, the streetcar line and downtown offices are all within a few blocks.",
    features: ["Rooftop terrace", "Skyline views", "Attached garage", "Quartz countertops", "Low-maintenance exterior"],
    map: { x: 52, y: 60 },
    featured: true,
  },
  {
    id: "lakeside-contemporary-hefner",
    title: "Lakeside contemporary with terrace",
    areaSlug: "lake-hefner",
    areaName: "Lake Hefner",
    price: 895000,
    beds: 4,
    baths: 4,
    sqft: 4100,
    type: "House",
    yearBuilt: 2017,
    lot: "0.41 acre",
    parking: "3-car garage",
    photos: [
      { src: homeImages.lakeside, alt: "Contemporary stone and glass home with a terrace overlooking a lake at sunset" },
      ...interiors("lakeside contemporary"),
    ],
    description:
      "Floor-to-ceiling glass frames the water from nearly every room. A wide back terrace, an outdoor fire feature and a second-floor balcony make the most of the sunset side of the lake.",
    features: ["Lake views", "Outdoor fire feature", "Second-floor balcony", "Chef's kitchen", "Home office"],
    map: { x: 38, y: 33 },
    featured: true,
  },
  {
    id: "mid-century-ranch-hefner",
    title: "Mid-century ranch under a pecan tree",
    areaSlug: "lake-hefner",
    areaName: "Lake Hefner",
    price: 329000,
    beds: 3,
    baths: 2,
    sqft: 1840,
    type: "House",
    yearBuilt: 1962,
    lot: "0.22 acre",
    parking: "2-car garage",
    photos: [
      { src: homeImages.ranch, alt: "White painted brick ranch home with a wood front door beneath a large tree" },
      ...interiors("mid-century ranch"),
    ],
    description:
      "One level, long sightlines and a picture window onto the front garden. The kitchen and both baths have been updated, and the lake trail is a few minutes away by bike.",
    features: ["Single-level living", "Updated kitchen and baths", "Mature trees", "Large back lawn", "Close to the lake trail"],
    map: { x: 44, y: 38 },
    featured: true,
  },
  {
    id: "warehouse-condo-midtown",
    title: "Warehouse-conversion condo",
    areaSlug: "midtown",
    areaName: "Midtown",
    price: 289000,
    beds: 2,
    baths: 2,
    sqft: 1210,
    type: "Condo",
    yearBuilt: 2015,
    lot: "Condominium",
    parking: "1 assigned space",
    photos: [
      { src: homeImages.condo, alt: "Brick warehouse-style condominium building with steel balconies at dusk" },
      ...interiors("warehouse condo"),
    ],
    description:
      "Exposed brick, tall industrial windows and a private steel balcony. A lock-and-leave home with secured entry, close to dining and the streetcar.",
    features: ["Exposed brick", "Private balcony", "Secured entry", "In-unit laundry", "Assigned parking"],
    map: { x: 56, y: 64 },
    featured: true,
  },
  {
    id: "new-build-yukon",
    title: "New build near the neighborhood pond",
    areaSlug: "yukon",
    areaName: "Yukon",
    price: 339000,
    beds: 4,
    baths: 2,
    sqft: 1980,
    type: "New build",
    yearBuilt: 2026,
    lot: "0.18 acre",
    parking: "2-car garage",
    photos: [
      { src: homeImages.newBuild, alt: "Newly built greige brick and stone single-storey home with a fresh lawn" },
      ...interiors("new-build home"),
    ],
    description:
      "A never-lived-in single-level plan with an open kitchen, a split bedroom layout and a covered patio. The neighborhood trail and pond are at the end of the street.",
    features: ["Never lived in", "Smart home package", "Covered patio", "Split bedroom plan", "Builder warranty"],
    map: { x: 15, y: 58 },
    featured: true,
  },
  {
    id: "five-bed-new-build-yukon",
    title: "Five-bedroom new build with flex room",
    areaSlug: "yukon",
    areaName: "Yukon",
    price: 418000,
    beds: 5,
    baths: 3,
    sqft: 2640,
    type: "New build",
    yearBuilt: 2026,
    lot: "0.2 acre",
    parking: "3-car garage",
    photos: [
      { src: homeImages.newBuild, alt: "New single-storey brick and stone home with a two-car garage under an open sky" },
      ...interiors("five-bedroom new build"),
    ],
    description:
      "Five bedrooms on a single level with a flex room at the front of the house. The kitchen island seats four and opens to the living room and a deep covered patio.",
    features: ["Flex room", "Oversized island", "3-car garage", "Covered patio", "Builder warranty"],
    map: { x: 21, y: 64 },
    featured: false,
  },
  {
    id: "updated-cottage-paseo",
    title: "Updated cottage near the galleries",
    areaSlug: "paseo",
    areaName: "Paseo Arts District",
    price: 274000,
    beds: 2,
    baths: 1,
    sqft: 1120,
    type: "House",
    yearBuilt: 1931,
    lot: "0.12 acre",
    parking: "Driveway",
    photos: [
      { src: homeImages.bungalow, alt: "Green craftsman cottage with a covered porch on a tree-lined street" },
      ...interiors("updated cottage"),
    ],
    description:
      "A compact, light-filled cottage with refinished floors, a new roof and a kitchen that opens to a brick patio. Two blocks from the district's curved main street.",
    features: ["Refinished floors", "Brick patio", "New roof", "Arched doorways", "Garden shed"],
    map: { x: 54, y: 51 },
    featured: false,
  },
  {
    id: "end-unit-townhome-midtown",
    title: "End-unit townhome with terrace",
    areaSlug: "midtown",
    areaName: "Midtown",
    price: 539000,
    beds: 3,
    baths: 3.5,
    sqft: 2380,
    type: "Townhome",
    yearBuilt: 2022,
    lot: "Townhome lot",
    parking: "2-car garage",
    photos: [
      { src: homeImages.townhome, alt: "Contemporary charcoal brick townhomes with wood cladding and street trees" },
      ...interiors("end-unit townhome"),
    ],
    description:
      "Windows on three sides, an en-suite bath for every bedroom and a top-floor terrace. Ground-floor flex space works as an office or a guest room.",
    features: ["End unit", "En-suite baths", "Top-floor terrace", "Ground-floor flex space", "EV-ready garage"],
    map: { x: 49, y: 66 },
    featured: false,
  },
  {
    id: "single-level-brick-edmond",
    title: "Single-level brick home on a cul-de-sac",
    areaSlug: "edmond",
    areaName: "Edmond",
    price: 398000,
    beds: 3,
    baths: 2,
    sqft: 2210,
    type: "House",
    yearBuilt: 1998,
    lot: "0.26 acre",
    parking: "2-car garage",
    photos: [
      { src: homeImages.ranch, alt: "Single-storey painted brick home with a picture window and mature tree" },
      ...interiors("single-level brick home"),
    ],
    description:
      "A well-kept one-storey with a vaulted living room, a sunroom off the kitchen and a backyard that borders a greenbelt.",
    features: ["Cul-de-sac lot", "Sunroom", "Vaulted ceilings", "Backs to greenbelt", "Storm shelter"],
    map: { x: 70, y: 20 },
    featured: false,
  },
];

/** Swap this for a live feed later. */
export function getListings(): Listing[] {
  return listings;
}

export function getListing(id: string): Listing | undefined {
  return listings.find((listing) => listing.id === id);
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((listing) => listing.featured);
}

export function getListingsByArea(areaSlug: string): Listing[] {
  return listings.filter((listing) => listing.areaSlug === areaSlug);
}
