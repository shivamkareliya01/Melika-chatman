import hero from "@/assets/hero.webp.asset.json";
import heroLoop from "@/assets/hero-loop.mp4.asset.json";
import welcomeDoor from "@/assets/welcome-door.webp.asset.json";
import introMarket from "@/assets/intro-market.webp.asset.json";
import introHomes from "@/assets/intro-homes.webp.asset.json";
import introNeighborhoods from "@/assets/intro-neighborhoods.webp.asset.json";
import consultationTable from "@/assets/consultation-table.webp.asset.json";
export const heroImageUrl: string = hero.url;
/** Silent looping background clip for the homepage hero; the photo is its poster. */
export const heroVideoUrl: string = heroLoop.url;

/** Shown in the portrait spots until a real portrait of the agent is supplied. */
export const portraitStandIn = {
  src: welcomeDoor.url,
  alt: "A navy front door with house keys in the lock, beside a potted olive tree",
} as const;

export const pageImages = {
  market: { src: introMarket.url, alt: "Aerial view of a tree-lined residential area at sunset with the city skyline on the horizon" },
  homes: { src: introHomes.url, alt: "Three homes on a tree-lined street at dusk with their lights on" },
  neighborhoods: { src: introNeighborhoods.url, alt: "A brick storefront street with a cafe patio and string lights in morning light" },
  consultation: { src: consultationTable.url, alt: "A round oak table by a window with two coffee cups and an open notebook" },
} as const;
