import { describe, expect, it } from "vitest";
import { leadSchema } from "@/lib/leads.schema";

const valid = {
  kind: "consultation",
  intent: "buy",
  preferredDay: "Weekday",
  preferredTime: "Morning",
  fullName: "Sample Visitor",
  email: "visitor@example.com",
  phone: "",
  message: "",
};

describe("leadSchema", () => {
  it("accepts a complete consultation request", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing or malformed email", () => {
    expect(leadSchema.safeParse({ ...valid, email: "" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an unknown intent", () => {
    expect(leadSchema.safeParse({ ...valid, intent: "rent" }).success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    expect(leadSchema.safeParse({ ...valid, website: "http://spam.example" }).success).toBe(false);
  });

  it("requires the listing for a tour request", () => {
    const { intent: _intent, ...rest } = valid;
    expect(leadSchema.safeParse({ ...rest, kind: "tour" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...rest, kind: "tour", listingId: "a", listingTitle: "A home" }).success).toBe(true);
  });
});
