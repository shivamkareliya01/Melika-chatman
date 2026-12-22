import home1 from "@/assets/home-1.webp.asset.json";
import home2 from "@/assets/home-2.webp.asset.json";
import home3 from "@/assets/home-3.webp.asset.json";
import home4 from "@/assets/home-4.webp.asset.json";
import home5 from "@/assets/home-5.webp.asset.json";
import home6 from "@/assets/home-6.webp.asset.json";
import home7 from "@/assets/home-7.webp.asset.json";
import home8 from "@/assets/home-8.webp.asset.json";
import living from "@/assets/interior-living.webp.asset.json";
import kitchen from "@/assets/interior-kitchen.webp.asset.json";
import bedroom from "@/assets/interior-bedroom.webp.asset.json";
import bath from "@/assets/interior-bath.webp.asset.json";
import midtown from "@/assets/area-midtown.webp.asset.json";
import paseo from "@/assets/area-paseo.webp.asset.json";
import edmond from "@/assets/area-edmond.webp.asset.json";
import yukon from "@/assets/area-yukon.webp.asset.json";
import hefner from "@/assets/area-hefner.webp.asset.json";

export const homeImages = {
  farmhouse: home1.url,
  bungalow: home2.url,
  traditional: home3.url,
  townhome: home4.url,
  lakeside: home5.url,
  ranch: home6.url,
  condo: home7.url,
  newBuild: home8.url,
} as const;

export const interiorImages = {
  living: living.url,
  kitchen: kitchen.url,
  bedroom: bedroom.url,
  bath: bath.url,
} as const;

export const areaImages = {
  midtown: midtown.url,
  paseo: paseo.url,
  edmond: edmond.url,
  yukon: yukon.url,
  hefner: hefner.url,
} as const;
