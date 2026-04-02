import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.steps.eyebrow}
            title={siteContent.steps.title}
            description="The platform gives buyers a simple mental model: first you define the boundaries, then AI executes inside those boundaries, and critical steps do not pass without review."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {siteContent.steps.items.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <div className="relative h-full">
                {index < siteContent.steps.items.length - 1 ? (
                  <div className="absolute left-[calc(100%-0.5rem)] top-7 hidden h-px w-5 bg-gradient-to-r from-accent/40 to-transparent lg:block" />
                ) : null}
                <SurfaceCard className="h-full p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 font-[var(--font-mono)] text-sm text-accentSoft">
                    0{index + 1}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-text">
                    {step.title}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-2xl border border-white/8 bg-black/10 px-4 py-3"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </SurfaceCard>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
