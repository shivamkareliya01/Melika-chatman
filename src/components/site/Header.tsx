import * as Dialog from "@radix-ui/react-dialog";
import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useSavedHomes } from "@/hooks/use-saved-homes";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/homes", label: "Homes" },
  { to: "/neighborhoods", label: "Neighborhoods" },
  { to: "/market", label: "Market" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const savedCount = useSavedHomes().saved.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || !overHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500",
        solid
          ? "border-b border-border/70 bg-background/97 text-foreground"
          : "border-b border-transparent bg-transparent text-background",
      )}
    >
      <div className="container-site flex h-18 items-center justify-between gap-6 md:h-20">
        <Link
          to="/"
          className="text-lg font-bold tracking-tight md:text-xl"
          aria-label={`${site.agentName}, home`}
        >
          {site.agentName}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative text-[0.9375rem] font-medium opacity-85 transition-opacity duration-300 hover:opacity-100 data-[status=active]:opacity-100 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/saved"
            aria-label={`Saved homes (${savedCount})`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full"
          >
            <Heart className="size-5" aria-hidden="true" />
            {savedCount > 0 ? (
              <span className="absolute top-0.5 right-0 min-w-4.5 rounded-full bg-champagne px-1 text-center text-[0.6875rem] font-bold text-navy">
                {savedCount}
              </span>
            ) : null}
          </Link>
          <Button asChild variant={solid ? "default" : "light"} className="hidden sm:inline-flex">
            <Link to="/book" onClick={() => window.scrollTo({ top: 0 })}>
              Book a Consultation
            </Link>
          </Button>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
                  solid
                    ? "border-input hover:border-foreground"
                    : "border-background/40 hover:border-background",
                )}
                aria-label="Open menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                className="fixed inset-0 z-[60] flex flex-col bg-navy text-navy-foreground data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 duration-300"
                aria-describedby={undefined}
              >
                <div className="container-site flex h-18 items-center justify-between">
                  <Dialog.Title className="text-lg font-bold tracking-tight">
                    {site.agentName}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-foreground/35 transition-colors duration-300 hover:border-navy-foreground"
                      aria-label="Close menu"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav
                  aria-label="Mobile"
                  className="container-site flex flex-1 flex-col justify-center gap-2 pb-10"
                >
                  {NAV.map((item, index) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 border-b border-navy-foreground/15 py-5 text-4xl font-bold tracking-tight"
                    >
                      <span className="serif-accent w-8 text-lg text-champagne">0{index + 1}</span>
                      {item.label}
                    </Link>
                  ))}
                  <Button asChild variant="light" size="lg" className="mt-10 w-full">
                    <Link
                      to="/book"
                      onClick={() => {
                        setOpen(false);
                        window.scrollTo({ top: 0 });
                      }}
                    >
                      Book a Consultation
                    </Link>
                  </Button>
                  <p className="mt-6 text-sm text-navy-muted">
                    {site.tagline} · {site.brokerage} · {site.team}
                  </p>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
