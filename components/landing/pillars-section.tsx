import {
  Binary,
  FolderKanban,
  LockKeyhole,
  Radar,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const iconMap = {
  isolation: FolderKanban,
  memory: Binary,
  approval: ShieldCheck,
  access: LockKeyhole,
  spend: ReceiptText,
  audit: Radar,
} as const;

export function PillarsSection() {
  return (
    <section id="pillars" className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.pillars.eyebrow}
            title={siteContent.pillars.title}
            description={siteContent.pillars.description}
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteContent.pillars.items.map((item, index) => {
            const Icon = iconMap[item.key];

            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <SurfaceCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.04] text-accentSoft transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-text">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
