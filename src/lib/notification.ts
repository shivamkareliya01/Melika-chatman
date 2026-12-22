import type { LeadInput } from "./leads.schema";

/** Phone numbers and free-text notes stay out of email; they are read on /admin. */
export function notificationText(lead: LeadInput, siteOrigin: string) {
  const what = lead.kind === "tour" ? "Tour request" : "Consultation request";
  return {
    subject: `${what} from ${lead.fullName.replace(/[\r\n]+/g, " ")}`,
    text: [
      `${what} from ${lead.fullName}`,
      `Email: ${lead.email}`,
      lead.kind === "tour" ? `Home: ${lead.listingTitle}` : `Goal: ${lead.intent}`,
      `Preferred: ${lead.preferredDay}, ${lead.preferredTime}`,
      "",
      `Read the full enquiry: ${siteOrigin}/admin`,
    ].join("\n"),
  };
}
