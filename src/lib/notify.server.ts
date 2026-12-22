import { serverEnv } from "./env.server";
import { notificationText } from "./notification";
import type { LeadInput } from "./leads.schema";

/**
 * Emails the agent about a new enquiry through Resend. Does nothing until
 * RESEND_API_KEY, LEAD_NOTIFY_TO and LEAD_NOTIFY_FROM are set, and never fails
 * the visitor's request: the enquiry is already saved.
 */
export async function notifyNewLead(lead: LeadInput, siteOrigin: string): Promise<void> {
  try {
    const key = await serverEnv("RESEND_API_KEY");
    const to = await serverEnv("LEAD_NOTIFY_TO");
    const from = await serverEnv("LEAD_NOTIFY_FROM");
    if (!key || !to || !from) return;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to, ...notificationText(lead, siteOrigin) }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("[leads] notification rejected", response.status);
  } catch (error) {
    console.error("[leads] notification failed", error);
  }
}
