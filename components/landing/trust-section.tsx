import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

export function TrustSection() {
  const leftColumn = siteContent.trust.points.slice(0, 4);
  const rightColumn = siteContent.trust.points.slice(4);

  return (
    <section className="mask-divider py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <SectionHeading
              eyebrow={siteContent.trust.eyebrow}
              title={siteContent.trust.title}
              description="This product can be explained to the business, the product team, and security without hand-waving. The system is clear at the level of rules, interface, and action history."
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {[leftColumn, rightColumn].map((column, columnIndex) => (
              <Reveal key={columnIndex} delay={columnIndex * 0.08}>
                <SurfaceCard className="h-full p-6">
                  <div className="space-y-4">
                    {column.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/10 px-4 py-4"
                      >
                        <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-success/10">
                          <Check className="h-4 w-4 text-success" />
                        </div>
                        <p className="text-sm leading-7 text-text">{point}</p>
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
