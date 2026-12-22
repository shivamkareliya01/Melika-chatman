import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/leads.functions";
import {
  consultationSchema,
  contactSchema,
  DAYS,
  INTENTS,
  RATE_LIMIT_MESSAGE,
  TIMES,
} from "@/lib/leads.schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ChoiceGroup, FormNote, Honeypot, TextAreaField, TextField } from "./fields";

type Intent = (typeof INTENTS)[number];
type Day = (typeof DAYS)[number];
type Time = (typeof TIMES)[number];

const INTENT_OPTIONS: { value: Intent; label: string; description: string }[] = [
  { value: "buy", label: "Buy", description: "I'm looking for a home." },
  { value: "sell", label: "Sell", description: "I have a home to sell." },
  { value: "both", label: "Both", description: "I'm selling and buying." },
];
const DAY_OPTIONS = DAYS.map((value) => ({ value, label: value }));
const TIME_OPTIONS = TIMES.map((value) => ({ value, label: value }));
const STEPS = ["Your goal", "Preferred time", "Contact details"] as const;

interface FormState {
  intent: Intent | "";
  preferredDay: Day | "";
  preferredTime: Time | "";
  fullName: string;
  email: string;
  phone: string;
  message: string;
  website: string;
}

const EMPTY: FormState = {
  intent: "",
  preferredDay: "",
  preferredTime: "",
  fullName: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

export function ConsultationForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  const send = useServerFn(submitLead);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: () => {
      setDone(true);
      requestAnimationFrame(() => headingRef.current?.focus());
    },
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const validateStep = (index: number): boolean => {
    const next: Errors = {};
    if (index === 0 && form.intent === "") next.intent = "Choose one to continue";
    if (index === 1) {
      if (form.preferredDay === "") next.preferredDay = "Choose a day";
      if (form.preferredTime === "") next.preferredTime = "Choose a time of day";
    }
    if (index === 2) {
      const parsed = contactSchema.safeParse(form);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (typeof key === "string" && !(key in next))
            next[key as keyof FormState] = issue.message;
        }
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goTo = (index: number) => {
    setStep(index);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStep(step)) return;
    if (step < 2) {
      goTo(step + 1);
      return;
    }
    const parsed = consultationSchema.safeParse({ kind: "consultation", ...form });
    if (!parsed.success) {
      setErrors({ fullName: "Please check your details and try again" });
      return;
    }
    mutation.mutate({ data: parsed.data });
  };

  if (done) {
    return (
      <div
        className="rounded-[28px] border border-navy-foreground/15 p-8 md:p-12"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-navy">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 text-3xl font-bold tracking-tight text-navy-foreground focus-visible:outline-hidden"
        >
          Thank you, {form.fullName.trim().split(" ")[0]}.
        </h3>
        <p className="mt-4 max-w-md text-navy-muted">
          Your request is in. {site.agentFirstName} will reach out at {form.email.trim()} to set up
          your consultation.
        </p>
        <Button
          type="button"
          variant="outline-light"
          className="mt-10"
          onClick={() => {
            setForm(EMPTY);
            setStep(0);
            setDone(false);
            mutation.reset();
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-[28px] border border-navy-foreground/15 p-6 md:p-10"
    >
      <Honeypot value={form.website} onChange={(value) => set("website", value)} />

      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Progress">
        {STEPS.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined}>
            <span
              className={cn(
                "block h-0.5 rounded-full transition-colors duration-500",
                index <= step ? "bg-champagne" : "bg-navy-foreground/20",
              )}
            />
            <span
              className={cn(
                "mt-3 block text-xs font-semibold tracking-wide",
                index === step ? "text-navy-foreground" : "text-navy-muted",
              )}
            >
              <span className="serif-accent mr-1.5 text-sm text-champagne">{index + 1}</span>
              <span className="max-sm:sr-only">{label}</span>
            </span>
          </li>
        ))}
      </ol>

      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-bold tracking-tight text-navy-foreground focus-visible:outline-hidden md:text-3xl"
      >
        {step === 0
          ? "What brings you here?"
          : step === 1
            ? "When suits you best?"
            : "How can Melika reach you?"}
      </h3>
      <p className="mt-2 text-sm text-navy-muted">
        Step {step + 1} of {STEPS.length}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          className="mt-8 space-y-7"
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0, x: -16 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {step === 0 ? (
            <ChoiceGroup
              tone="dark"
              layout="cards"
              legend="I'd like to"
              name="intent"
              options={INTENT_OPTIONS}
              value={form.intent}
              onChange={(value) => set("intent", value)}
              error={errors.intent}
            />
          ) : null}

          {step === 1 ? (
            <>
              <ChoiceGroup
                tone="dark"
                legend="Preferred day"
                name="preferredDay"
                options={DAY_OPTIONS}
                value={form.preferredDay}
                onChange={(value) => set("preferredDay", value)}
                error={errors.preferredDay}
              />
              <ChoiceGroup
                tone="dark"
                legend="Preferred time of day"
                name="preferredTime"
                options={TIME_OPTIONS}
                value={form.preferredTime}
                onChange={(value) => set("preferredTime", value)}
                error={errors.preferredTime}
              />
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  tone="dark"
                  label="Full name"
                  name="fullName"
                  autoComplete="name"
                  maxLength={100}
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                  error={errors.fullName}
                />
                <TextField
                  tone="dark"
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  error={errors.email}
                />
              </div>
              <TextField
                tone="dark"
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
                tone="dark"
                label="Anything Melika should know?"
                hint="Optional"
                name="message"
                maxLength={1000}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                error={errors.message}
              />
              <p className="text-sm text-navy-muted">
                Your details are used to reply to you. See the{" "}
                <Link to="/privacy" className="underline underline-offset-4">
                  privacy policy
                </Link>
                .
              </p>
            </>
          ) : null}
        </motion.div>
      </AnimatePresence>

      {mutation.isError ? (
        <p role="alert" className="mt-6 text-sm font-medium text-champagne">
          {mutation.error.message === RATE_LIMIT_MESSAGE
            ? RATE_LIMIT_MESSAGE
            : "Your request didn't go through. Please try again in a moment."}
        </p>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        {step > 0 ? (
          <Button
            type="button"
            variant="outline-light"
            onClick={() => goTo(step - 1)}
            disabled={mutation.isPending}
          >
            <ArrowLeft aria-hidden="true" /> Back
          </Button>
        ) : (
          <FormNote tone="dark">Takes about a minute.</FormNote>
        )}
        <Button type="submit" variant="light" size="lg" disabled={mutation.isPending}>
          {step < 2 ? (
            <>
              Continue <ArrowRight aria-hidden="true" />
            </>
          ) : mutation.isPending ? (
            "Sending..."
          ) : (
            "Request consultation"
          )}
        </Button>
      </div>
    </form>
  );
}
