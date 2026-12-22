import { createFileRoute } from "@tanstack/react-router";
import { AreaTile } from "@/components/home/AreaTiles";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { PageIntro } from "@/components/site/PageIntro";
import { pageImages } from "@/lib/media";
import { Reveal } from "@/components/site/Reveal";
import { getListingsByArea } from "@/data/listings";
import { neighborhoods } from "@/data/neighborhoods";
import { site } from "@/lib/site";

const title = `${site.city} neighborhoods | ${site.agentName}`;
const description = `Get to know Midtown, the Paseo Arts District, Edmond, Yukon and Lake Hefner: parks, cafes, commutes and homes in each area.`;

export const Route = createFileRoute("/neighborhoods/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NeighborhoodsPage,
});

function NeighborhoodsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Neighborhoods"
        image={pageImages.neighborhoods}
        title={
          <>
            Find the area <span className="serif-accent font-normal text-champagne-deep">that fits.</span>
          </>
        }
        intro={`Five parts of ${site.metro}, each with its own streets, parks and pace.`}
      />
      <section className="container-site section-y">
        <ul className="grid gap-5 md:grid-cols-2">
          {neighborhoods.map((area, index) => {
            const count = getListingsByArea(area.slug).length;
            return (
              <li key={area.slug} className={index === 0 ? "md:col-span-2" : undefined}>
                <Reveal className={index === 0 ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}>
                  <AreaTile area={area} large={index === 0} />
                </Reveal>
                <p className="mt-3 text-sm text-muted-foreground">
                  {count} sample {count === 1 ? "home" : "homes"} · {area.highlights.slice(0, 3).join(" · ")}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <ConsultationCta />
    </>
  );
}
