import { PageIntro } from "@/components/site/PageIntro";
import { site } from "@/lib/site";

export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <>
      <PageIntro eyebrow="Legal" title={title} />
      <div className="container-site section-y">
        <div className="max-w-2xl space-y-10">
          {!site.launched ? (
            <p className="rounded-[20px] bg-ivory p-6 text-sm">
              Draft for review. {site.agentName}, {site.brokerage} or a lawyer should approve this
              wording before the site goes live.
            </p>
          ) : null}
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl">{section.heading}</h2>
              <p className="mt-4 text-muted-foreground">{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
