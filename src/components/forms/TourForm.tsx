import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/leads.functions";
import { DAYS, RATE_LIMIT_MESSAGE, TIMES, tourSchema } from "@/lib/leads.schema";
import { site } from "@/lib/site";
import { ChoiceGroup, Honeypot, TextAreaField, TextField } from "./fields";

type Day = (typeof DAYS)[number];
type Time = (typeof TIMES)[number];

interface State {
  preferredDay: Day | "";
  preferredTime: Time | "";
  fullName: string;
  email: string;
  phone: string;
  message: string;
  website: string;
}
const EMPTY: State = {
  preferredDay: "",
  preferredTime: "",
  fullName: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};
type Errors = Partial<Record<keyof State, string>>;

export function TourForm({ listingId, listingTitle }: { listingId: string; listingTitle: string }) {
  const [form, setForm] = useState<State>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const send = useServerFn(submitLead);
  const mutation = useMutation({ mutationFn: send });

  const set = <K extends keyof State>(key: K, value: State[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = tourSchema.safeParse({ kind: "tour", listingId, listingTitle, ...form });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in form && !(key in next))
          next[key as keyof State] = issue.message;
      }
      setErrors(next);
      return;
    }
    mutation.mutate({ data: parsed.data });
  };

  if (mutation.isSuccess) {
    return (
      <div role="status" aria-live="polite" className="rounded-[20px] bg-ivory p-7">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-bold tracking-tight">Tour request sent.</h3>
        <p className="mt-3 text-muted-foreground">
          {site.agentFirstName} will reach out at {form.email.trim()} to arrange a time.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6">
      <Honeypot value={form.website} onChange={(value) => set("website", value)} />
      <ChoiceGroup
        legend="Preferred day"
        name="tourDay"
        options={DAYS.map((value) => ({ value, label: value }))}
        value={form.preferredDay}
        onChange={(value) => set("preferredDay", value)}
        error={errors.preferredDay}
      />
      <ChoiceGroup
        legend="Preferred time of day"
        name="tourTime"
        options={TIMES.map((value) => ({ value, label: value }))}
        value={form.preferredTime}
        onChange={(value) => set("preferredTime", value)}
        error={errors.preferredTime}
      />
      <TextField
        label="Full name"
        name="fullName"
        autoComplete="name"
        maxLength={100}
        value={form.fullName}
        onChange={(e) => set("fullName", e.target.value)}
        error={errors.fullName}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={255}
        value={form.email}
        onChange={(e) => set("email", e.target.value)}
        error={errors.email}
      />
      <TextField
        label="Phone"
        hint="Optional"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={30}
        value={form.phone}
        onChange={(e) => set("phone", e.target.value)}
        error={errors.phone}
      />
      <TextAreaField
        label="Questions about this home?"
        hint="Optional"
        name="message"
        maxLength={1000}
        value={form.message}
        onChange={(e) => set("message", e.target.value)}
        error={errors.message}
      />
      {mutation.isError ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {mutation.error.message === RATE_LIMIT_MESSAGE
            ? RATE_LIMIT_MESSAGE
            : "Your request didn't go through. Please try again in a moment."}
        </p>
      ) : null}
      <p className="text-sm text-muted-foreground">
        Your details are used to reply to you. See the{" "}
        <Link to="/privacy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
      <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending..." : "Request a Tour"}
      </Button>
    </form>
  );
}
