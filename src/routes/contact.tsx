import { createFileRoute } from "@tanstack/react-router";
import { Consultation } from "@/components/home/Consultation";
import { ContactList } from "@/components/site/ContactList";
import { PageIntro } from "@/components/site/PageIntro";
import { pageImages } from "@/lib/media";
import { site } from "@/lib/site";

const title = `Contact ${site.agentName} | ${site.city}`;
const description = `Get in touch with ${site.agentName} of ${site.brokerage} about buying or selling in ${site.metro}.`;

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={`Talk with ${site.agentFirstName}.`}
        intro="Reach out directly, or send a request below."
        image={pageImages.consultation}
      >
        <ContactList className="mt-8 text-lg font-semibold" />
      </PageIntro>
      <Consultation />
    </>
  );
}
