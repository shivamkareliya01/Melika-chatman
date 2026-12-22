export interface MortgageInput {
  /** Home price in dollars */
  price: number;
  /** Down payment as a percentage of the price, 0-100 */
  downPercent: number;
  /** Annual interest rate as a percentage, e.g. 6.5 */
  ratePercent: number;
  /** Loan term in years */
  years: number;
  /** Annual property tax as a percentage of the price */
  taxPercent: number;
  /** Annual home insurance in dollars */
  insuranceYearly: number;
  /** Monthly HOA dues in dollars */
  hoaMonthly: number;
}

export interface MortgageResult {
  downPayment: number;
  loanAmount: number;
  principalAndInterest: number;
  tax: number;
  insurance: number;
  hoa: number;
  total: number;
}

const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;

/** Standard fixed-rate amortisation. All monthly figures are in dollars. */
export function calculateMortgage(input: MortgageInput): MortgageResult {
  const price = clamp(input.price, 0, 100_000_000);
  const downPercent = clamp(input.downPercent, 0, 100);
  const rate = clamp(input.ratePercent, 0, 30);
  const years = clamp(input.years, 1, 50);

  const downPayment = (price * downPercent) / 100;
  const loanAmount = price - downPayment;
  const months = Math.round(years * 12);
  const monthlyRate = rate / 100 / 12;

  const principalAndInterest =
    monthlyRate === 0
      ? loanAmount / months
      : (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

  const tax = (price * clamp(input.taxPercent, 0, 10)) / 100 / 12;
  const insurance = clamp(input.insuranceYearly, 0, 1_000_000) / 12;
  const hoa = clamp(input.hoaMonthly, 0, 100_000);

  return {
    downPayment,
    loanAmount,
    principalAndInterest,
    tax,
    insurance,
    hoa,
    total: principalAndInterest + tax + insurance + hoa,
  };
}
