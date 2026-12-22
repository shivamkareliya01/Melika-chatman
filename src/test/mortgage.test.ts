import { describe, expect, it } from "vitest";
import { calculateMortgage } from "@/lib/mortgage";

const base = { taxPercent: 0, insuranceYearly: 0, hoaMonthly: 0 };

describe("calculateMortgage", () => {
  it("matches the standard amortisation formula", () => {
    // $400,000 home, 20% down -> $320,000 loan at 6% for 30 years = $1,918.56 / month
    const r = calculateMortgage({ ...base, price: 400000, downPercent: 20, ratePercent: 6, years: 30 });
    expect(r.downPayment).toBe(80000);
    expect(r.loanAmount).toBe(320000);
    expect(r.principalAndInterest).toBeCloseTo(1918.56, 2);
  });

  it("adds tax, insurance and HOA to the monthly total", () => {
    const r = calculateMortgage({ price: 400000, downPercent: 20, ratePercent: 6, years: 30, taxPercent: 1.2, insuranceYearly: 2400, hoaMonthly: 50 });
    expect(r.tax).toBeCloseTo(400, 6);
    expect(r.insurance).toBeCloseTo(200, 6);
    expect(r.total).toBeCloseTo(1918.56 + 400 + 200 + 50, 2);
  });

  it("divides the loan evenly at a 0% rate", () => {
    const r = calculateMortgage({ ...base, price: 360000, downPercent: 0, ratePercent: 0, years: 30 });
    expect(r.principalAndInterest).toBeCloseTo(1000, 6);
  });

  it("returns no loan payment with 100% down", () => {
    const r = calculateMortgage({ ...base, price: 300000, downPercent: 100, ratePercent: 6.5, years: 30 });
    expect(r.loanAmount).toBe(0);
    expect(r.total).toBe(0);
  });
});
