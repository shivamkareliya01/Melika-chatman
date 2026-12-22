import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { getListing } from "@/data/listings";
import { clientIp } from "./client-ip.server";
import { leadSchema, RATE_LIMIT_MESSAGE } from "./leads.schema";
import { saveLead } from "./leads.server";
import { notifyNewLead } from "./notify.server";
import { createRateLimiter } from "./rate-limit";

const limiter = createRateLimiter(5, 10 * 60_000);

/** Public: stores a consultation or tour request. Returns nothing private. */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const ip = clientIp();
    if (limiter.blocked(ip)) throw new Error(RATE_LIMIT_MESSAGE);

    let lead = data;
    if (lead.kind === "tour") {
      // Take the title from our own data, never from the browser.
      const listing = getListing(lead.listingId);
      if (!listing) throw new Error("That home is no longer listed");
      lead = { ...lead, listingTitle: listing.title };
    }

    limiter.record(ip);
    await saveLead(lead);
    await notifyNewLead(lead, getRequestUrl().origin);
    return { ok: true as const };
  });
