/**
 * Neighborhood guide copy. Draft descriptions of places and amenities only —
 * review each line with Melika before launch.
 */
import { areaImages } from "./images";

export type GuideTopic = "Parks" | "Cafes" | "Commute" | "Amenities";

export interface Neighborhood {
  slug: string;
  name: string;
  /** One short line for tiles */
  line: string;
  image: string;
  imageAlt: string;
  overview: string[];
  guide: Record<GuideTopic, { title: string; text: string }>;
  highlights: string[];
  map: { x: number; y: number };
}

export const GUIDE_TOPICS: GuideTopic[] = ["Parks", "Cafes", "Commute", "Amenities"];

export const neighborhoods: Neighborhood[] = [
  {
    slug: "midtown",
    name: "Midtown",
    line: "Brick streets, patios and the streetcar.",
    image: areaImages.midtown,
    imageAlt: "Brick commercial buildings with cafe patios and a streetcar in Midtown at dusk",
    overview: [
      "Midtown sits just north of downtown, a compact district of restored brick buildings, newer townhomes and condo conversions.",
      "Most errands can be done on foot, and the streetcar loop links the district with downtown and Bricktown.",
    ],
    guide: {
      Parks: {
        title: "Green space within reach",
        text: "Pocket parks and a dog park sit inside the district, and Scissortail Park's lawns, lake and trails are a short streetcar ride south.",
      },
      Cafes: {
        title: "Coffee on nearly every block",
        text: "Independent coffee shops, bakeries and patio restaurants fill the ground floors of the district's brick buildings.",
      },
      Commute: {
        title: "Close to downtown",
        text: "Downtown offices are a walk, bike ride or streetcar stop away, with quick access to I-235 and I-40 for trips across the metro.",
      },
      Amenities: {
        title: "Everyday needs nearby",
        text: "Groceries, fitness studios, medical offices and live music venues are all within the district or a few blocks beyond it.",
      },
    },
    highlights: ["Streetcar line", "Walkable dining", "Townhomes and condos", "Minutes from downtown"],
    map: { x: 53, y: 62 },
  },
  {
    slug: "paseo",
    name: "Paseo Arts District",
    line: "Galleries, stucco and curved streets.",
    image: areaImages.paseo,
    imageAlt: "Curved street of Spanish Revival buildings with clay tile roofs in the Paseo Arts District",
    overview: [
      "The Paseo is a small arts district built in the 1920s, known for Spanish Revival storefronts along a curved main street.",
      "The surrounding blocks are lined with craftsman bungalows and cottages, many with original woodwork and deep front porches.",
    ],
    guide: {
      Parks: {
        title: "Shaded streets and small parks",
        text: "Mature trees line the residential blocks, with neighborhood parks and playgrounds a short walk from the main street.",
      },
      Cafes: {
        title: "Patios between the galleries",
        text: "Cafes, restaurants and a handful of bars share the main street with working studios and galleries.",
      },
      Commute: {
        title: "Central by car",
        text: "Downtown is a short drive south, and nearby arterials connect to I-235 and I-44.",
      },
      Amenities: {
        title: "Art on the calendar",
        text: "Monthly gallery walks and an annual arts festival bring the street to life, with shops and studios open year-round.",
      },
    },
    highlights: ["Historic bungalows", "Working galleries", "Monthly gallery walk", "Central location"],
    map: { x: 51, y: 49 },
  },
  {
    slug: "edmond",
    name: "Edmond",
    line: "Tall trees, wide lots and a lake.",
    image: areaImages.edmond,
    imageAlt: "Tree-lined residential street with brick homes and a curving sidewalk in Edmond",
    overview: [
      "Edmond lies on the north side of the metro, with established neighborhoods, newer developments and a historic downtown of its own.",
      "Lots tend to be larger here, and many streets are shaded by mature oaks.",
    ],
    guide: {
      Parks: {
        title: "Lake and trail access",
        text: "Arcadia Lake offers boating, swimming areas and wooded trails, and city parks with ponds and playgrounds are spread through town.",
      },
      Cafes: {
        title: "A downtown of its own",
        text: "Downtown Edmond has coffee shops, bakeries and restaurants along its main street, with more options in the shopping centres to the west.",
      },
      Commute: {
        title: "North of the city",
        text: "The Broadway Extension and I-35 run south to Oklahoma City. Allow extra time at peak hours.",
      },
      Amenities: {
        title: "Full-service suburb",
        text: "A university campus, golf courses, a farmers market and major shopping are all within the city limits.",
      },
    },
    highlights: ["Larger lots", "Arcadia Lake", "Historic downtown", "Golf courses"],
    map: { x: 64, y: 15 },
  },
  {
    slug: "yukon",
    name: "Yukon",
    line: "New construction and open sky.",
    image: areaImages.yukon,
    imageAlt: "Newer brick homes beside a pond and walking trail at the edge of open prairie in Yukon",
    overview: [
      "Yukon sits west of Oklahoma City along historic Route 66, with a traditional main street and a growing number of new-construction neighborhoods.",
      "Many newer developments include ponds, walking trails and neighborhood pools.",
    ],
    guide: {
      Parks: {
        title: "Trails and ponds",
        text: "City parks offer walking trails, ponds, playgrounds and a seasonal light display, and many neighborhoods have trails of their own.",
      },
      Cafes: {
        title: "Main Street stops",
        text: "Local coffee shops and diners sit along Main Street, with more restaurants near the interstate.",
      },
      Commute: {
        title: "West on I-40",
        text: "I-40 and the Kilpatrick Turnpike connect Yukon with downtown Oklahoma City and the northwest side of the metro.",
      },
      Amenities: {
        title: "Shopping close to home",
        text: "Grocery stores, big-box retail and a community centre are clustered near the interstate exits.",
      },
    },
    highlights: ["New construction", "Neighborhood trails", "Route 66 main street", "Turnpike access"],
    map: { x: 17, y: 60 },
  },
  {
    slug: "lake-hefner",
    name: "Lake Hefner",
    line: "Sunsets, sailboats and a long trail.",
    image: areaImages.hefner,
    imageAlt: "Lighthouse and sailboats on Lake Hefner at sunset beside a shoreline trail",
    overview: [
      "The neighborhoods around Lake Hefner in northwest Oklahoma City range from mid-century ranch homes to newer builds near the water.",
      "A paved trail circles the lake, passing a small lighthouse, a marina and a public golf course.",
    ],
    guide: {
      Parks: {
        title: "A trail around the water",
        text: "A paved multi-use trail loops the lake, with parks, fishing docks and picnic areas along the shore.",
      },
      Cafes: {
        title: "Dinner with a view",
        text: "Restaurants with patios line the east shore, and coffee shops are scattered through the surrounding shopping centres.",
      },
      Commute: {
        title: "Northwest side access",
        text: "Hefner Parkway and Northwest Expressway lead toward downtown and the turnpike system.",
      },
      Amenities: {
        title: "On and off the water",
        text: "Sailing, kayaking and public golf are available at the lake, with groceries and retail a few minutes away.",
      },
    },
    highlights: ["Lake trail", "Sailing and golf", "Mid-century homes", "Waterfront dining"],
    map: { x: 40, y: 35 },
  },
];

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.slug === slug);
}
