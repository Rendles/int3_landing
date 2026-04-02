import { CheckCircle2, PenSquare, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { cn } from "@/lib/cn";
import { siteContent } from "@/content/site-content";

export function UseCaseSection() {
  return (
    <section className="mask-divider py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <SectionHeading
              eyebrow={siteContent.useCase.eyebrow}
              title={`Example: ${siteContent.useCase.title}`}
              description={siteContent.useCase.description}
            />

            <SurfaceCard className="mt-8 p-6">
              <div className="text-sm text-muted">Scenario</div>
              <div className="mt-2 text-xl font-semibold text-text">
                A marketing content agent with approval before publishing
              </div>
              <div className="mt-5 grid gap-3 text-sm text-muted">
                {[
                  ["Domain", "Marketing"],
                  ["Memory", "Brand memory + Marketing memory"],
                  ["Allowed tools", "Brand Library, CMS, Social Publisher"],
                  ["Write policy", "Publish action requires approval"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/10 px-4 py-3"
                  >
                    <span>{label}</span>
                    <span className="text-text">{value}</span>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <div className="absolute left-5 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-accent/60 to-transparent sm:block" />
              <div className="space-y-4">
                {siteContent.useCase.steps.map((step, index) => {
                  const isApproval = index === 6 || index === 7;
                  const isComplete = index > 7;
                  const Icon = isApproval ? ShieldAlert : isComplete ? CheckCircle2 : PenSquare;

                  return (
                    <SurfaceCard
                      key={step}
                      className={cn(
                        "relative p-5 sm:pl-16",
                        isApproval && "border-warning/25 bg-warning/5",
                        isComplete && "border-success/20"
                      )}
                    >
                      <div className="absolute left-5 top-5 hidden h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] sm:flex">
                        <Icon
                          className={cn(
                            "h-4 w-4",
                            isApproval ? "text-warning" : isComplete ? "text-success" : "text-accentSoft"
                          )}
                        />
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-xs uppercase tracking-[0.22em] text-muted">
                            Step {index + 1}
                          </div>
                          <div className="mt-2 text-base leading-7 text-text">{step}</div>
                        </div>
                        <div
                          className={cn(
                            "rounded-full px-3 py-1 text-xs",
                            isApproval && "bg-warning/10 text-warning",
                            isComplete && "bg-success/10 text-success",
                            !isApproval && !isComplete && "bg-white/[0.05] text-muted"
                          )}
                        >
                          {isApproval ? "Approval checkpoint" : isComplete ? "Completed" : "In run"}
                        </div>
                      </div>
                    </SurfaceCard>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
