import { Link } from "@tanstack/react-router";
import { isSet, site } from "@/lib/site";
import { ContactList } from "./ContactList";

const LINKS = [
  { to: "/homes", label: "Homes" },
  { to: "/neighborhoods", label: "Neighborhoods" },
  { to: "/market", label: "Market" },
  { to: "/about", label: "About" },
  { to: "/saved", label: "Saved homes" },
  { to: "/contact", label: "Contact" },
] as const;

const LEGAL: { label: string; text: string }[] = [
  { label: "License", text: site.legal.license },
  { label: "Brokerage disclosure", text: site.legal.brokerageDisclosure },
  { label: "MLS notice", text: site.legal.mlsNotice },
  { label: "Equal Housing Opportunity", text: site.legal.equalHousing },
];

export function Footer() {
  return (
    <footer className="bg-ivory text-foreground">
      <div className="container-site py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-bold tracking-tight">{site.agentName}</p>
            <p className="serif-accent mt-2 text-xl text-champagne-deep">{site.tagline}</p>
            <p className="mt-6 text-[0.9375rem] text-muted-foreground">
              {site.brokerage}
              <br />
              {site.team}
              <br />
              Serving {site.cityState}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-muted-foreground">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/book"
                  onClick={() => window.scrollTo({ top: 0 })}
                  className="underline-offset-4 hover:underline"
                >
                  Book a consultation
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-muted-foreground">Contact</p>
            <ContactList className="mt-5 text-[0.9375rem]" />
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Follow</p>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {site.social.map(({ name, url }) => (
                <li key={name}>
                  {isSet(url) ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {name}
                    </a>
                  ) : (
                    `[${name} link]`
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-16 grid gap-x-10 gap-y-6 border-t border-border pt-10 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {LEGAL.map((item) => (
            <div key={item.label}>
              <dt className="font-semibold">{item.label}</dt>
              <dd className="mt-1 text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 flex gap-6 text-sm font-semibold">
          <Link to="/privacy" className="underline-offset-4 hover:underline">
            Privacy policy
          </Link>
          <Link to="/terms" className="underline-offset-4 hover:underline">
            Terms of use
          </Link>
        </p>

        <p className="mt-4 text-sm text-muted-foreground">
          Listings and market figures on this site are samples for illustration and are not offers
          of real property. © {site.agentName}.
        </p>
      </div>
    </footer>
  );
}
