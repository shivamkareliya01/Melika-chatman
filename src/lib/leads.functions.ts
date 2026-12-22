import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "./leads.schema";
import { saveLead } from "./leads.server";

/** Public: stores a consultation or tour request. Returns nothing private. */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    await saveLead(data);
    return { ok: true as const };
  });
