import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: `Terms of use | ${site.agentName}` }] }),
  component: () => (
    <LegalPage
      title="Terms of use"
      sections={[
        {
          heading: "Information on this site",
          text: "Content is for general information. It is not legal, financial or tax advice, and it is not an offer to sell or a guarantee that any home is available.",
        },
        {
          heading: "Estimates",
          text: "Mortgage calculator results are estimates based on the numbers you enter. A lender can give you actual figures.",
        },
        {
          heading: "Listings and market figures",
          text: "Listings and figures may be samples or may change without notice. Verify every detail before making a decision.",
        },
        {
          heading: "Your requests",
          text: `Sending a request does not create an agency relationship with ${site.agentName} or ${site.brokerage}. That requires a written agreement.`,
        },
      ]}
    />
  ),
});
