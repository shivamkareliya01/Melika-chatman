import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { LeadInput } from "./leads.schema";

const orNull = (value: string) => (value.trim() === "" ? null : value.trim());

export async function saveLead(lead: LeadInput): Promise<void> {
  const { error } = await supabaseAdmin.from("leads").insert({
    kind: lead.kind,
    intent: lead.kind === "consultation" ? lead.intent : null,
    preferred_day: lead.preferredDay,
    preferred_time: lead.preferredTime,
    full_name: lead.fullName,
    email: lead.email.toLowerCase(),
    phone: orNull(lead.phone),
    message: orNull(lead.message),
    listing_id: lead.kind === "tour" ? lead.listingId : null,
    listing_title: lead.kind === "tour" ? lead.listingTitle : null,
  });
  if (error) {
    console.error("[leads] insert failed", error.message);
    throw new Error("Could not save the request");
  }
}
