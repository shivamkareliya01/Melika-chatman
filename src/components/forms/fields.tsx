import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

const controlClass = (tone: Tone, invalid: boolean) =>
  cn(
    "w-full rounded-2xl border bg-transparent px-5 py-3.5 text-base transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
    tone === "dark"
      ? "border-navy-foreground/25 text-navy-foreground placeholder:text-navy-muted/70 hover:border-navy-foreground/50 focus-visible:outline-champagne"
      : "border-input bg-background text-foreground placeholder:text-muted-foreground/70 hover:border-foreground/40 focus-visible:outline-champagne-deep",
    invalid && (tone === "dark" ? "border-champagne" : "border-destructive"),
  );

function ErrorText({ id, tone, children }: { id: string; tone: Tone; children?: string | undefined }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className={cn("mt-2 text-sm font-medium", tone === "dark" ? "text-champagne" : "text-destructive")}>
      {children}
    </p>
  );
}

interface BaseProps {
  label: string;
  error?: string | undefined;
  hint?: string;
  tone?: Tone;
}

export function TextField({
  label,
  error,
  hint,
  tone = "light",
  className,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-2 block text-sm font-semibold", tone === "dark" ? "text-navy-foreground" : "text-foreground")}>
        {label}
        {hint ? <span className={cn("ml-2 font-normal", tone === "dark" ? "text-navy-muted" : "text-muted-foreground")}>{hint}</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass(tone, Boolean(error))}
        {...props}
      />
      <ErrorText id={`${id}-error`} tone={tone}>
        {error}
      </ErrorText>
    </div>
  );
}

export function TextAreaField({
  label,
  error,
  hint,
  tone = "light",
  className,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-2 block text-sm font-semibold", tone === "dark" ? "text-navy-foreground" : "text-foreground")}>
        {label}
        {hint ? <span className={cn("ml-2 font-normal", tone === "dark" ? "text-navy-muted" : "text-muted-foreground")}>{hint}</span> : null}
      </label>
      <textarea
        id={id}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlClass(tone, Boolean(error)), "resize-y")}
        {...props}
      />
      <ErrorText id={`${id}-error`} tone={tone}>
        {error}
      </ErrorText>
    </div>
  );
}

interface ChoiceGroupProps<T extends string> {
  legend: string;
  name: string;
  options: readonly { value: T; label: string; description?: string }[];
  value: T | "";
  onChange: (value: T) => void;
  error?: string | undefined;
  tone?: Tone;
  layout?: "pills" | "cards";
}

/** Radio group drawn as pills or cards; arrow keys and Tab work as native radios. */
export function ChoiceGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  tone = "light",
  layout = "pills",
}: ChoiceGroupProps<T>) {
  const id = useId();
  const dark = tone === "dark";
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className={cn("mb-3 text-sm font-semibold", dark ? "text-navy-foreground" : "text-foreground")}>{legend}</legend>
      <div className={cn(layout === "cards" ? "grid gap-3 sm:grid-cols-3" : "flex flex-wrap gap-2.5")}>
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "relative cursor-pointer border transition-[background-color,border-color,color] duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
                layout === "cards" ? "rounded-[20px] p-5" : "rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold",
                dark
                  ? "has-focus-visible:outline-champagne " +
                      (checked
                        ? "border-navy-foreground bg-navy-foreground text-navy"
                        : "border-navy-foreground/25 text-navy-foreground hover:border-navy-foreground/60")
                  : "has-focus-visible:outline-champagne-deep " +
                      (checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-background text-foreground hover:border-foreground/50"),
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {layout === "cards" ? (
                <>
                  <span className="block text-lg font-bold tracking-tight">{option.label}</span>
                  {option.description ? (
                    <span className={cn("mt-1 block text-sm", checked ? "opacity-80" : dark ? "text-navy-muted" : "text-muted-foreground")}>
                      {option.description}
                    </span>
                  ) : null}
                </>
              ) : (
                option.label
              )}
            </label>
          );
        })}
      </div>
      <ErrorText id={`${id}-error`} tone={tone}>
        {error}
      </ErrorText>
    </fieldset>
  );
}

export function FormNote({ tone = "light", children }: { tone?: Tone; children: ReactNode }) {
  return <p className={cn("text-sm", tone === "dark" ? "text-navy-muted" : "text-muted-foreground")}>{children}</p>;
}

/** Hidden from people; bots that fill it are rejected by the server. */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
