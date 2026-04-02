import { AlertTriangle, EyeOff, FileQuestion, WalletCards } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const problemIcons = [EyeOff, AlertTriangle, FileQuestion, WalletCards];

export function ProblemSection() {
  return (
    <section className="mask-divider py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow={siteContent.problem.eyebrow}
              title={siteContent.problem.title}
              description="The main barrier is not model quality. The main barrier is how to place AI inside business processes in a way the company can trust."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <SurfaceCard className="p-6 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {siteContent.problem.cards.map((item, index) => {
                  const Icon = problemIcons[index];
                  return (
                    <div
                      key={item}
                      className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-danger/10">
                        <Icon className="h-5 w-5 text-danger" />
                      </div>
                      <p className="mt-4 text-base leading-7 text-text">{item}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-[1.5rem] border border-accent/15 bg-accent/8 p-5">
                <div className="text-sm uppercase tracking-[0.24em] text-accentSoft">
                  {siteContent.problem.answerTitle}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {siteContent.problem.answerPoints.map((point) => (
                    <div
                      key={point}
                      className="rounded-2xl border border-white/8 bg-background/40 px-4 py-3 text-sm text-text"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </SurfaceCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
