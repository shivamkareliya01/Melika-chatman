import { createFileRoute } from "@tanstack/react-router";
import { Consultation } from "@/components/home/Consultation";
import { site } from "@/lib/site";

const title = `Book a consultation | ${site.agentName}`;
const description = `Request a consultation with ${site.agentName} of ${site.brokerage} about buying or selling in ${site.metro}.`;

export const Route = createFileRoute("/book")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }] }),
  component: () => (
    <div className="bg-navy pt-18 md:pt-20">
      <Consultation page />
    </div>
  ),
});
