import { describe, expect, it } from "vitest";
import { toCsv } from "@/lib/csv";
import { notificationText } from "@/lib/notification";
import { passwordMatches } from "@/lib/password";
import { createRateLimiter } from "@/lib/rate-limit";

describe("createRateLimiter", () => {
  it("blocks after the limit and frees up after the window", () => {
    const limiter = createRateLimiter(2, 1000);
    limiter.record("a", 0);
    limiter.record("a", 10);
    expect(limiter.blocked("a", 20)).toBe(true);
    expect(limiter.blocked("b", 20)).toBe(false);
    expect(limiter.blocked("a", 1500)).toBe(false);
  });
});

describe("toCsv", () => {
  it("escapes quotes and defuses spreadsheet formulas", () => {
    const csv = toCsv([{ name: '=HYPERLINK("x")', note: null }], ["name", "note"]);
    expect(csv).toBe('"name","note"\r\n"\'=HYPERLINK(""x"")",""');
  });
});

describe("notificationText", () => {
  it("leaves the phone number and message out of the email", () => {
    const { text } = notificationText(
      {
        kind: "consultation",
        intent: "buy",
        preferredDay: "Weekday",
        preferredTime: "Morning",
        fullName: "Sample Visitor",
        email: "visitor@example.com",
        phone: "555 010 0199",
        message: "private note",
      },
      "https://example.com",
    );
    expect(text).not.toContain("555");
    expect(text).not.toContain("private note");
    expect(text).toContain("https://example.com/admin");
  });
});

describe("passwordMatches", () => {
  it("accepts only the exact password", async () => {
    expect(await passwordMatches("correct-horse", "correct-horse")).toBe(true);
    expect(await passwordMatches("correct-hors", "correct-horse")).toBe(false);
  });
});
