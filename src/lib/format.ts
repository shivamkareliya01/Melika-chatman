const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const num = new Intl.NumberFormat("en-US");

export const formatPrice = (value: number) => usd.format(Math.round(value));
export const formatNumber = (value: number) => num.format(Math.round(value));

/** $585,000 -> $585K, $1,250,000 -> $1.25M */
export function formatPriceShort(value: number) {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  return `$${Math.round(value / 1000)}K`;
}

export const formatBaths = (baths: number) => (Number.isInteger(baths) ? `${baths}` : baths.toFixed(1));
