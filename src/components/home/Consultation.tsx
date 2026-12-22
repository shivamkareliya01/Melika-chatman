import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { pageImages } from "@/lib/media";
import { site } from "@/lib/site";

export function Consultation() {
  return (
    <section id="consultation" className="scroll-mt-20 bg-navy text-navy-foreground section-y" aria-labelledby="consultation-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4 text-champagne">Consultation</p>
          <h2 id="consultation-title" className="type-section">
            Let's find <span className="serif-accent font-normal text-champagne">your fit.</span>
          </h2>
          <p className="mt-6 max-w-md text-navy-muted">
            Three quick questions, then {site.agentFirstName} will be in touch to set up a conversation about your plans.
          </p>
          <ol className="mt-12 space-y-6">
            {["Tell me if you're buying, selling or both.", "Pick a time that suits you.", "Share how to reach you."].map(
              (line, index) => (
                <li key={line} className="flex items-baseline gap-5 border-t border-navy-foreground/15 pt-6">
                  <span className="serif-accent text-2xl text-champagne" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ),
            )}
          </ol>
          <div className="mt-12 aspect-[16/10] overflow-hidden rounded-[20px]">
            <img
              src={pageImages.consultation.src}
              alt={pageImages.consultation.alt}
              loading="lazy"
              decoding="async"
              width={1152}
              height={1440}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
