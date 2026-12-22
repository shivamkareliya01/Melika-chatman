import { z } from "zod";

export const RATE_LIMIT_MESSAGE =
  "Too many requests from this connection. Please try again in a few minutes.";

export const INTENTS = ["buy", "sell", "both"] as const;
export const DAYS = ["Weekday", "Weekend", "Either"] as const;
export const TIMES = ["Morning", "Afternoon", "Evening"] as const;

const name = z.string().trim().min(2, "Please enter your name").max(100, "That name is too long");
const email = z
  .string()
  .trim()
  .min(1, "Please enter your email")
  .max(255, "That email is too long")
  .email("Enter a valid email address");
const phone = z
  .string()
  .trim()
  .max(30, "That phone number is too long")
  .refine((v) => v === "" || /^[0-9+().\-\s]{7,30}$/.test(v), "Enter a valid phone number");
const message = z.string().trim().max(1000, "Please keep your note under 1,000 characters");

export const contactSchema = z.object({ fullName: name, email, phone, message });

export const consultationSchema = z.object({
  kind: z.literal("consultation"),
  intent: z.enum(INTENTS, { message: "Choose one to continue" }),
  preferredDay: z.enum(DAYS, { message: "Choose a day" }),
  preferredTime: z.enum(TIMES, { message: "Choose a time of day" }),
  fullName: name,
  email,
  phone,
  message,
  /** Honeypot: real visitors leave this empty */
  website: z.string().max(0).optional(),
});

export const tourSchema = z.object({
  kind: z.literal("tour"),
  listingId: z.string().trim().min(1).max(60),
  listingTitle: z.string().trim().min(1).max(160),
  preferredDay: z.enum(DAYS, { message: "Choose a day" }),
  preferredTime: z.enum(TIMES, { message: "Choose a time of day" }),
  fullName: name,
  email,
  phone,
  message,
  website: z.string().max(0).optional(),
});

export const leadSchema = z.discriminatedUnion("kind", [consultationSchema, tourSchema]);
export type LeadInput = z.infer<typeof leadSchema>;
