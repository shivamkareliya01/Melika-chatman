import { useId, useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";
import { calculateMortgage } from "@/lib/mortgage";
import { cn } from "@/lib/utils";

const TERMS = [15, 20, 30] as const;

function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step,
  min = 0,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  step: number;
  min?: number;
  max: number;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <div className="flex items-center rounded-2xl border border-input bg-background px-4 transition-colors duration-300 focus-within:border-foreground hover:border-foreground/40">
        {prefix ? <span className="text-muted-foreground">{prefix}</span> : null}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(event) => {
            const next = event.target.valueAsNumber;
            onChange(Number.isFinite(next) ? Math.min(max, Math.max(min, next)) : 0);
          }}
          className="w-full min-w-0 bg-transparent px-2 py-3 text-base tabular-nums focus-visible:outline-hidden"
        />
        {suffix ? <span className="shrink-0 text-muted-foreground">{suffix}</span> : null}
      </div>
    </div>
  );
}

export function MortgageCalculator({ initialPrice = 350000, compact = false }: { initialPrice?: number; compact?: boolean }) {
  const [price, setPrice] = useState(initialPrice);
  const [downPercent, setDownPercent] = useState(10);
  const [ratePercent, setRatePercent] = useState(6.5);
  const [years, setYears] = useState<number>(30);
  const [taxPercent, setTaxPercent] = useState(1.1);
  const [insuranceYearly, setInsuranceYearly] = useState(2400);
  const [hoaMonthly, setHoaMonthly] = useState(0);

  const result = useMemo(
    () => calculateMortgage({ price, downPercent, ratePercent, years, taxPercent, insuranceYearly, hoaMonthly }),
    [price, downPercent, ratePercent, years, taxPercent, insuranceYearly, hoaMonthly],
  );

  const parts = [
    { label: "Principal and interest", value: result.principalAndInterest, bar: "bg-navy" },
    { label: "Property tax", value: result.tax, bar: "bg-champagne" },
    { label: "Home insurance", value: result.insurance, bar: "bg-chart-3" },
    { label: "HOA dues", value: result.hoa, bar: "bg-chart-5" },
  ];
  const total = result.total > 0 ? result.total : 1;

  return (
    <div className={cn("grid gap-8", compact ? "" : "lg:grid-cols-[1.15fr_1fr] lg:gap-12")}>
      <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Mortgage calculator">
        <div className="sm:col-span-2">
          <NumberField label="Home price" prefix="$" value={price} onChange={setPrice} step={5000} max={20_000_000} />
        </div>
        <NumberField label="Down payment" suffix="%" value={downPercent} onChange={setDownPercent} step={1} max={100} />
        <NumberField label="Interest rate" suffix="%" value={ratePercent} onChange={setRatePercent} step={0.125} max={30} />
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-semibold">Loan term</legend>
          <div className="flex flex-wrap gap-2.5">
            {TERMS.map((term) => (
              <label
                key={term}
                className={cn(
                  "cursor-pointer rounded-full border px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-champagne-deep",
                  years === term ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background hover:border-foreground/50",
                )}
              >
                <input type="radio" name="term" className="sr-only" checked={years === term} onChange={() => setYears(term)} />
                {term} years
              </label>
            ))}
          </div>
        </fieldset>
        <NumberField label="Property tax" suffix="% / yr" value={taxPercent} onChange={setTaxPercent} step={0.05} max={10} />
        <NumberField label="Home insurance" prefix="$" suffix="/ yr" value={insuranceYearly} onChange={setInsuranceYearly} step={100} max={100_000} />
        <div className="sm:col-span-2">
          <NumberField label="HOA dues" prefix="$" suffix="/ mo" value={hoaMonthly} onChange={setHoaMonthly} step={25} max={10_000} />
        </div>
      </form>

      <div className="rounded-[20px] bg-navy p-7 text-navy-foreground md:p-9" aria-live="polite">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow text-navy-muted">Monthly payment</p>
          <span className="rounded-full border border-navy-foreground/30 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] uppercase">
            Estimate only
          </span>
        </div>
        <p className="mt-5 text-5xl font-bold tracking-[-0.035em] tabular-nums md:text-6xl" data-testid="mortgage-total">
          {formatPrice(result.total)}
        </p>
        <div className="mt-7 flex h-2 overflow-hidden rounded-full bg-navy-foreground/15" aria-hidden="true">
          {parts.map((part) => (
            <span
              key={part.label}
              className={cn("h-full transition-[width] duration-500", part.bar === "bg-navy" ? "bg-navy-foreground" : part.bar)}
              style={{ width: `${(part.value / total) * 100}%` }}
            />
          ))}
        </div>
        <dl className="mt-7 space-y-3 text-[0.9375rem]">
          {parts.map((part) => (
            <div key={part.label} className="flex items-center justify-between gap-4">
              <dt className="flex items-center gap-3 text-navy-muted">
                <span className={cn("h-2 w-2 rounded-full", part.bar === "bg-navy" ? "bg-navy-foreground" : part.bar)} aria-hidden="true" />
                {part.label}
              </dt>
              <dd className="font-semibold tabular-nums">{formatPrice(part.value)}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 border-t border-navy-foreground/15 pt-4">
            <dt className="text-navy-muted">Down payment</dt>
            <dd className="font-semibold tabular-nums">{formatPrice(result.downPayment)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-navy-muted">Loan amount</dt>
            <dd className="font-semibold tabular-nums">{formatPrice(result.loanAmount)}</dd>
          </div>
        </dl>
        <p className="mt-7 text-sm text-navy-muted">
          Estimate only. Your rate, taxes and insurance will vary; a lender can give you exact figures.
        </p>
      </div>
    </div>
  );
}
