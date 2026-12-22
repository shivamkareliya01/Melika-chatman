import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GUIDE_TOPICS, neighborhoods, type Neighborhood } from "@/data/neighborhoods";

export function GuideCards({ area }: { area: Neighborhood }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
      {GUIDE_TOPICS.map((topic, index) => {
        const item = area.guide[topic];
        return (
          <li key={topic} className="flex flex-col rounded-[20px] bg-background p-6 md:p-7">
            <p className="flex items-baseline justify-between gap-3">
              <span className="eyebrow text-champagne-deep">{topic}</span>
              <span className="serif-accent text-xl text-muted-foreground" aria-hidden="true">
                0{index + 1}
              </span>
            </p>
            <h3 className="mt-8 text-xl font-bold tracking-tight">{item.title}</h3>
            <p className="mt-3 text-[0.9375rem] text-muted-foreground">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function NeighborhoodGuide() {
  const first = neighborhoods[0];
  if (!first) return null;
  return (
    <Tabs defaultValue={first.slug}>
      <div className="-mx-5 overflow-x-auto px-5 no-scrollbar md:mx-0 md:px-0">
        <TabsList className="h-auto w-max gap-1 rounded-full bg-background p-1.5">
          {neighborhoods.map((area) => (
            <TabsTrigger
              key={area.slug}
              value={area.slug}
              className="rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold text-muted-foreground transition-colors duration-300 hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
            >
              {area.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {neighborhoods.map((area) => (
        <TabsContent key={area.slug} value={area.slug} className="mt-8 animate-in fade-in-0 duration-500">
          <GuideCards area={area} />
          <Link
            to="/neighborhoods/$slug"
            params={{ slug: area.slug }}
            className="mt-8 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            Explore {area.name} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </TabsContent>
      ))}
    </Tabs>
  );
}
