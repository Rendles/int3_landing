import { Briefcase, Building2, ScanSearch, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const icons = [Briefcase, Sparkles, Building2, ScanSearch];

export function AudienceSection() {
  return (
    <section className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.audience.eyebrow}
            title={siteContent.audience.title}
            description="The platform speaks the language of the business while still standing up to technical and security review."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {siteContent.audience.cards.map((card, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={card.title} delay={index * 0.05}>
                <SurfaceCard className="h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-accentSoft" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-text">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
