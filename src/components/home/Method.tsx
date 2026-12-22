import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const STEPS = [
  { title: "Know your numbers", text: "We look at budget, financing and monthly costs first, so every home you see is one that works." },
  { title: "Find your fit", text: "Location, layout and lifestyle needs shape a short list worth your time." },
  { title: "Negotiate smart", text: "Clear advice on price, terms and timing, backed by what comparable homes are doing." },
  { title: "Move with confidence", text: "Inspections, paperwork and closing are handled in order, with no loose ends." },
];

export function Method() {
  return (
    <div className="container-site">
      <SectionHeading
        eyebrow="The Fit and Savvy method"
        title={
          <>
            Four steps, <span className="serif-accent font-normal text-champagne-deep">no guesswork.</span>
          </>
        }
        intro="Fit is about the right match: the right home, at the right price, on terms that suit you."
      />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-[20px] bg-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="bg-background">
            <Reveal delay={index * 0.08} className="flex h-full flex-col p-7 md:p-9">
              <span className="serif-accent text-6xl leading-none text-champagne-deep" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="mt-10 text-2xl font-bold tracking-tight">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
