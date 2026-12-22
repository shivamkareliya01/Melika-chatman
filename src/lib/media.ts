export const heroImageUrl: string = "/media/hero.webp";
/** Silent looping background clip for the homepage hero; the photo is its poster. */
export const heroVideoUrl: string = "/media/hero-loop.mp4";

/** Shown in the portrait spots until a real portrait of the agent is supplied. */
export const portraitStandIn = {
  src: "/media/welcome-door.webp",
  alt: "A navy front door with house keys in the lock, beside a potted olive tree",
} as const;

export const pageImages = {
  market: {
    src: "/media/intro-market.webp",
    alt: "Aerial view of a tree-lined residential area at sunset with the city skyline on the horizon",
  },
  homes: {
    src: "/media/intro-homes.webp",
    alt: "Three homes on a tree-lined street at dusk with their lights on",
  },
  neighborhoods: {
    src: "/media/intro-neighborhoods.webp",
    alt: "A brick storefront street with a cafe patio and string lights in morning light",
  },
  consultation: {
    src: "/media/consultation-table.webp",
    alt: "A round oak table by a window with two coffee cups and an open notebook",
  },
} as const;
