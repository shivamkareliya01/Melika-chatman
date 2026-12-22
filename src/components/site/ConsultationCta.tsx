import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function ConsultationCta() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="container-site flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between lg:py-28">
        <div className="max-w-2xl">
          <h2 className="type-section">
            Ready when you are.{" "}
            <span className="serif-accent text-champagne">Let's talk it through.</span>
          </h2>
          <p className="mt-5 text-navy-muted">
            Tell {site.agentFirstName} what you're looking for and when you'd like to talk.
          </p>
        </div>
        <Button asChild variant="light" size="lg">
          <Link to="/book">
            Book a Consultation <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
