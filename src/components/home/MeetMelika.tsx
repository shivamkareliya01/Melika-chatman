import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PortraitPlaceholder } from "@/components/site/PortraitPlaceholder";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export function MeetMelika({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
      <Reveal>
        <PortraitPlaceholder className="aspect-[4/5] w-full rounded-[20px]" />
      </Reveal>
      <Reveal delay={0.1}>
        <p className="eyebrow mb-4 text-champagne-deep">Meet {site.agentFirstName}</p>
        <Heading className="type-section">
          Hi, I'm {site.agentFirstName}. <span className="serif-accent font-normal text-champagne-deep">I help you find what fits.</span>
        </Heading>
        <div className="mt-7 space-y-5 text-muted-foreground">
          <p>
            Buying or selling a home is a big decision, and it should feel clear rather than rushed. I start by
            listening: what you need, what you can do without, and what the numbers say.
          </p>
          <p>
            From there I guide you step by step, from the first search to the day you get your keys. You'll always
            know where things stand and what comes next.
          </p>
          <p className="text-sm">Draft bio. {site.agentFirstName}'s own words go here.</p>
        </div>
        <dl className="mt-9 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-muted-foreground">Brokerage</dt>
            <dd className="mt-2 text-lg font-semibold">{site.brokerage}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted-foreground">Team</dt>
            <dd className="mt-2 text-lg font-semibold">{site.team}</dd>
          </div>
        </dl>
        <Button asChild size="lg" className="mt-10">
          <Link to="/" hash="consultation">
            Book a Consultation
          </Link>
        </Button>
      </Reveal>
    </div>
  );
}
