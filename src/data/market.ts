/**
 * SAMPLE MARKET DATA — illustrative figures only, not real statistics.
 * Replace with figures from a market data source before launch.
 */
export const marketGlance = [
  { label: "Average listing price", value: 342000, format: "currency" as const },
  { label: "Active listings", value: 1284, format: "number" as const },
  { label: "Average home price", value: 318500, format: "currency" as const },
];

export const medianPriceTrend = [
  { month: "Jan", price: 286000 },
  { month: "Feb", price: 289000 },
  { month: "Mar", price: 294000 },
  { month: "Apr", price: 301000 },
  { month: "May", price: 307000 },
  { month: "Jun", price: 312000 },
  { month: "Jul", price: 315000 },
  { month: "Aug", price: 313000 },
  { month: "Sep", price: 309000 },
  { month: "Oct", price: 311000 },
  { month: "Nov", price: 314000 },
  { month: "Dec", price: 318000 },
];

export const propertyTypeMix = [
  { type: "Houses", share: 62 },
  { type: "New builds", share: 18 },
  { type: "Townhomes", share: 12 },
  { type: "Condos", share: 8 },
];

export const priceRangeMix = [
  { range: "Under $250K", listings: 286 },
  { range: "$250K-$400K", listings: 512 },
  { range: "$400K-$600K", listings: 318 },
  { range: "$600K-$900K", listings: 124 },
  { range: "$900K+", listings: 44 },
];
