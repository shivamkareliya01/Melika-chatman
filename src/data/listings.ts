/**
 * SAMPLE LISTINGS
 * ---------------------------------------------------------------------------
 * Every home below is illustrative. Nothing here is a real property, price or
 * address. To go live, replace `getListings` / `getListing` with calls to an
 * MLS / IDX feed that returns the same `Listing` shape — no page or component
 * needs to change.
 */
import { homeImages } from "./images";

export const PROPERTY_TYPES = ["House", "Townhome", "Condo", "New build"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface ListingPhoto {
  src: string;
  alt: string;
  room: string;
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

const ROOMS = [
  { file: "living", label: "Living room" },
  { file: "kitchen", label: "Kitchen" },
  { file: "bedroom", label: "Bedroom" },
  { file: "bath", label: "Bathroom" },
] as const;

const interiors = (id: string): ListingPhoto[] =>
  ROOMS.map((room, index) => ({
    src: `/media/tours/${id}-${room.file}.webp`,
    alt: roomAlts[id]?.[index] ?? room.label,
    room: room.label,
  }));

/** Illustrative room photos, one set per home, in ROOMS order. */
const roomAlts: Record<string, [string, string, string, string]> = {
  "modern-farmhouse-edmond": [
    "Living room with a fireplace, patterned armchairs and a white sofa",
    "White shaker kitchen with a farmhouse sink and subway tile",
    "Vaulted grey bedroom with skylights and a balcony door",
    "White-tiled bathroom with a freestanding tub under a window",
  ],
  "craftsman-bungalow-paseo": [
    "Sitting room with built-in bookshelves around a fireplace",
    "Kitchen with blue open shelving and an exposed brick wall",
    "Bedroom with floral bedding and French doors to a balcony",
    "Bathroom with an oval mirror and herringbone tiled shower",
  ],
  "traditional-brick-edmond": [
    "Great room with a stone fireplace and timber ceiling beams",
    "Cream kitchen with pendant lights and a granite island",
    "Primary bedroom in warm gold with paired bedside lamps",
    "Double vanity with wood-framed mirrors and wall sconces",
  ],
  "urban-townhome-midtown": [
    "Living room with a tall window wall and a dark sectional sofa",
    "Kitchen with wood-grain cabinets and a white island with stools",
    "Bedroom with navy bedding beside a large city window",
    "Dark-walled bathroom with a raised tub and round lit mirrors",
  ],
  "lakeside-contemporary-hefner": [
    "Open living room with a sunken seating area facing the water",
    "Open-plan kitchen and dining area leading out to the terrace",
    "Grey bedroom with a corner window over the trees",
    "Bathroom with a freestanding tub and floor-to-ceiling windows",
  ],
  "mid-century-ranch-hefner": [
    "Living room with a leather lounge chair and an upright piano",
    "Bright kitchen with wood counters and a dining table",
    "Bedroom with a wood-panelled headboard wall",
    "Bathroom with warm tile, a tub and a wide window",
  ],
  "warehouse-condo-midtown": [
    "Loft living room with a steel staircase and tall factory windows",
    "Kitchen with a dome pendant over a wooden dining table",
    "Bedroom with exposed concrete beams and dark-framed windows",
    "Bathroom with a slipper tub against an exposed brick wall",
  ],
  "new-build-yukon": [
    "Living room with white sofas and a glass coffee table",
    "Kitchen with a white island, stools and a range hood",
    "Bedroom with a dark wood bed and a writing desk",
    "Grey bathroom with a vanity and a tiled tub surround",
  ],
  "five-bed-new-build-yukon": [
    "Open living and dining room with dark wood floors",
    "Large kitchen with two islands in warm wood and stone",
    "Bedroom with a sculptural pendant light and walk-in closet",
    "Cream primary bathroom with a double-sided fireplace",
  ],
  "updated-cottage-paseo": [
    "Living room with herringbone floors and a blue velvet sofa",
    "Kitchen sink set in a sunny bay window",
    "Simple white bedroom with a copper lamp",
    "Compact bathroom under a skylight",
  ],
  "end-unit-townhome-midtown": [
    "Living and dining space with a navy shelving wall",
    "Long white kitchen with a dining end and pendant lights",
    "Bedroom with plum walls, tall windows and a starburst light",
    "Bathroom with a freestanding tub beside a glass shower",
  ],
  "single-level-brick-edmond": [
    "Living room with a wood media wall and wide windows",
    "Traditional kitchen with a large island and three pendants",
    "Bedroom with wooden blinds and soft evening light",
    "Bathroom with teal walls, a soaking tub and wood vanities",
  ],
};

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
      {
        src: homeImages.farmhouse,
        alt: "White modern farmhouse with a dark metal roof and cedar porch posts",
        room: "Outside",
      },
      ...interiors("modern-farmhouse-edmond"),
    ],
    description:
      "Board-and-batten siding, a deep covered porch and an open main floor that runs from the kitchen island to the fireplace. The primary suite sits on the ground level, with three bedrooms and a loft upstairs.",
    features: [
      "Ground-floor primary suite",
      "Covered back patio",
      "Walk-in pantry",
      "Upstairs loft",
      "Mudroom with built-ins",
    ],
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
      {
        src: homeImages.bungalow,
        alt: "Sage green craftsman bungalow with a wide front porch and brick columns",
        room: "Outside",
      },
      ...interiors("craftsman-bungalow-paseo"),
    ],
    description:
      "Original woodwork and built-ins meet updated wiring, plumbing and a reworked kitchen. The wide front porch looks onto a street shaded by mature trees, a short walk from the galleries.",
    features: [
      "Original hardwood floors",
      "Updated kitchen",
      "Wide front porch",
      "Fenced back garden",
      "Detached studio space",
    ],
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
      {
        src: homeImages.traditional,
        alt: "Two-storey red brick home with an arched entry and three-car garage",
        room: "Outside",
      },
      ...interiors("traditional-brick-edmond"),
    ],
    description:
      "A formal entry opens to a two-storey living room with a wall of windows. Five bedrooms, a study off the foyer and a bonus room over the garage give this home room to flex.",
    features: [
      "Study with French doors",
      "Bonus room",
      "Storm shelter",
      "Sprinkler system",
      "Covered patio",
    ],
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
      {
        src: homeImages.townhome,
        alt: "Row of charcoal brick and wood townhomes with rooftop terraces",
        room: "Outside",
      },
      ...interiors("urban-townhome-midtown"),
    ],
    description:
      "Living space on the second floor, bedrooms above and a rooftop terrace with a skyline view. Restaurants, the streetcar line and downtown offices are all within a few blocks.",
    features: [
      "Rooftop terrace",
      "Skyline views",
      "Attached garage",
      "Quartz countertops",
      "Low-maintenance exterior",
    ],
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
      {
        src: homeImages.lakeside,
        alt: "Contemporary stone and glass home with a terrace overlooking a lake at sunset",
        room: "Outside",
      },
      ...interiors("lakeside-contemporary-hefner"),
    ],
    description:
      "Floor-to-ceiling glass frames the water from nearly every room. A wide back terrace, an outdoor fire feature and a second-floor balcony make the most of the sunset side of the lake.",
    features: [
      "Lake views",
      "Outdoor fire feature",
      "Second-floor balcony",
      "Chef's kitchen",
      "Home office",
    ],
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
      {
        src: homeImages.ranch,
        alt: "White painted brick ranch home with a wood front door beneath a large tree",
        room: "Outside",
      },
      ...interiors("mid-century-ranch-hefner"),
    ],
    description:
      "One level, long sightlines and a picture window onto the front garden. The kitchen and both baths have been updated, and the lake trail is a few minutes away by bike.",
    features: [
      "Single-level living",
      "Updated kitchen and baths",
      "Mature trees",
      "Large back lawn",
      "Close to the lake trail",
    ],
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
      {
        src: homeImages.condo,
        alt: "Brick warehouse-style condominium building with steel balconies at dusk",
        room: "Outside",
      },
      ...interiors("warehouse-condo-midtown"),
    ],
    description:
      "Exposed brick, tall industrial windows and a private steel balcony. A lock-and-leave home with secured entry, close to dining and the streetcar.",
    features: [
      "Exposed brick",
      "Private balcony",
      "Secured entry",
      "In-unit laundry",
      "Assigned parking",
    ],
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
      {
        src: homeImages.newBuild,
        alt: "Newly built greige brick and stone single-storey home with a fresh lawn",
        room: "Outside",
      },
      ...interiors("new-build-yukon"),
    ],
    description:
      "A never-lived-in single-level plan with an open kitchen, a split bedroom layout and a covered patio. The neighborhood trail and pond are at the end of the street.",
    features: [
      "Never lived in",
      "Smart home package",
      "Covered patio",
      "Split bedroom plan",
      "Builder warranty",
    ],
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
      {
        src: homeImages.newBuild,
        alt: "New single-storey brick and stone home with a two-car garage under an open sky",
        room: "Outside",
      },
      ...interiors("five-bed-new-build-yukon"),
    ],
    description:
      "Five bedrooms on a single level with a flex room at the front of the house. The kitchen island seats four and opens to the living room and a deep covered patio.",
    features: [
      "Flex room",
      "Oversized island",
      "3-car garage",
      "Covered patio",
      "Builder warranty",
    ],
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
      {
        src: homeImages.bungalow,
        alt: "Green craftsman cottage with a covered porch on a tree-lined street",
        room: "Outside",
      },
      ...interiors("updated-cottage-paseo"),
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
      {
        src: homeImages.townhome,
        alt: "Contemporary charcoal brick townhomes with wood cladding and street trees",
        room: "Outside",
      },
      ...interiors("end-unit-townhome-midtown"),
    ],
    description:
      "Windows on three sides, an en-suite bath for every bedroom and a top-floor terrace. Ground-floor flex space works as an office or a guest room.",
    features: [
      "End unit",
      "En-suite baths",
      "Top-floor terrace",
      "Ground-floor flex space",
      "EV-ready garage",
    ],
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
      {
        src: homeImages.ranch,
        alt: "Single-storey painted brick home with a picture window and mature tree",
        room: "Outside",
      },
      ...interiors("single-level-brick-edmond"),
    ],
    description:
      "A well-kept one-storey with a vaulted living room, a sunroom off the kitchen and a backyard that borders a greenbelt.",
    features: [
      "Cul-de-sac lot",
      "Sunroom",
      "Vaulted ceilings",
      "Backs to greenbelt",
      "Storm shelter",
    ],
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
