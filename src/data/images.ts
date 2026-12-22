/** Pictures live in public/media so the site works on any host. */
const media = (file: string) => `/media/${file}`;

export const homeImages = {
  farmhouse: media("home-1.webp"),
  bungalow: media("home-2.webp"),
  traditional: media("home-3.webp"),
  townhome: media("home-4.webp"),
  lakeside: media("home-5.webp"),
  ranch: media("home-6.webp"),
  condo: media("home-7.webp"),
  newBuild: media("home-8.webp"),
} as const;

export const areaImages = {
  midtown: media("area-midtown.webp"),
  paseo: media("area-paseo.webp"),
  edmond: media("area-edmond.webp"),
  yukon: media("area-yukon.webp"),
  hefner: media("area-hefner.webp"),
} as const;
