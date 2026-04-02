import { Minus, Plus, ShieldEllipsis } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const icons = [Minus, ShieldEllipsis, Plus];

export function PositioningSection() {
  return (
    <section className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.positioning.eyebrow}
            title={siteContent.positioning.title}
            description={siteContent.positioning.description}
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {siteContent.positioning.cards.map((card, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={card.title} delay={0.05 * index}>
                <SurfaceCard className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-accentSoft" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-text">
                    {card.title}
                  </h3>
                  <div className="mt-5 space-y-3 text-sm leading-6 text-muted">
                    {card.points.map((point) => (
                      <div
                        key={point}
                        className="rounded-2xl border border-white/6 bg-black/10 px-4 py-3"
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
