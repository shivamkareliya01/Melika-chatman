import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getListings } from "@/data/listings";

describe("home tours", () => {
  const listings = getListings();

  it("gives every home an outside photo and four rooms", () => {
    for (const listing of listings) {
      expect(listing.photos.map((photo) => photo.room)).toEqual([
        "Outside",
        "Living room",
        "Kitchen",
        "Bedroom",
        "Bathroom",
      ]);
    }
  });

  it("never shares a room photo between homes, and every file exists", () => {
    const rooms = listings.flatMap((listing) => listing.photos.slice(1).map((photo) => photo.src));
    expect(new Set(rooms).size).toBe(rooms.length);
    for (const src of rooms) expect(existsSync(`public${src}`), src).toBe(true);
  });
});
