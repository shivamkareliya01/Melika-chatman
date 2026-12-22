import { createFileRoute } from "@tanstack/react-router";
import { MeetMelika } from "@/components/home/MeetMelika";
import { Method } from "@/components/home/Method";
import { Reviews } from "@/components/home/Reviews";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { site } from "@/lib/site";

const title = `About ${site.agentName} | ${site.tagline}`;
const description = `Meet ${site.agentName}, ${site.tagline}, with ${site.brokerage} and ${site.team}, and see how the Fit and Savvy method guides buyers and sellers in ${site.city}.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-[72px] md:pt-40 lg:pb-[120px]" aria-label={`Meet ${site.agentFirstName}`}>
        <MeetMelika headingLevel="h1" />
      </section>
      <section className="bg-ivory section-y" aria-label="The Fit and Savvy method">
        <Method />
      </section>
      <section className="section-y" aria-label="Client reviews">
        <Reviews />
      </section>
      <ConsultationCta />
    </>
  );
}
