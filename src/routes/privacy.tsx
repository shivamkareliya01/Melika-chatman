import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: `Privacy policy | ${site.agentName}` }] }),
  component: () => (
    <LegalPage
      title="Privacy policy"
      sections={[
        {
          heading: "What you send us",
          text: "When you request a consultation or a tour we collect your name, email address, preferred day and time, and, if you give them, your phone number and message. Tour requests also record which home you asked about.",
        },
        {
          heading: "How it is used",
          text: `${site.agentName} uses these details to reply to your request and help with your home search or sale. They are not sold.`,
        },
        {
          heading: "Where it is kept",
          text: "Requests are stored in the website's database, which is not publicly readable. The hosting, database and email providers that run the website process this information on our behalf.",
        },
        {
          heading: "Your browser",
          text: "Homes you save are kept only in your own browser. Fonts are loaded from Google Fonts, so Google receives your IP address when a page loads. The website's host may keep standard server logs.",
        },
        {
          heading: "Your choices",
          text: `You can ask to see, correct or delete what you have sent. Contact: ${site.contact.email}.`,
        },
      ]}
    />
  ),
});
