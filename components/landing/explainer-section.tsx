import { Binary, CheckCheck, Shield } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const icons = [Binary, CheckCheck, Shield];

export function ExplainerSection() {
  return (
    <section id="security" className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.explainer.eyebrow}
            title={siteContent.explainer.title}
            description="Even the advanced mechanics look like clear business rules: what is available, when approval is required, and how the platform keeps each run within safe boundaries."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {siteContent.explainer.panels.map((panel, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={panel.title} delay={index * 0.06}>
                <SurfaceCard className="h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-accentSoft" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-text">
                    {panel.title}
                  </h3>
                  <div className="mt-5 space-y-3">
                    {panel.points.map((point) => (
                      <div
                        key={point}
                        className="rounded-2xl border border-white/8 bg-black/10 px-4 py-3 text-sm leading-6 text-muted"
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
