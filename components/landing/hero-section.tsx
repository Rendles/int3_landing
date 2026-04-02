import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Clock3,
  FolderLock,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

const heroIcons = [FolderLock, BadgeCheck, ShieldCheck, Clock3];

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <Reveal className="max-w-2xl">
            <Chip className="mb-6">{siteContent.hero.eyebrow}</Chip>
            <h1 className="text-balance text-5xl font-semibold tracking-[-0.06em] text-text sm:text-6xl lg:text-[5rem] lg:leading-[0.96]">
              {siteContent.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-muted sm:text-xl">
              {siteContent.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#final-cta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7b9dff] hover:shadow-glow"
              >
                {siteContent.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
              >
                {siteContent.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-4 text-sm text-muted">{siteContent.hero.trustLine}</p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {siteContent.hero.bullets.map((bullet, index) => {
                const Icon = heroIcons[index];
                return (
                  <div
                    key={bullet}
                    className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-text"
                  >
                    <Icon className="h-4 w-4 text-accentSoft" />
                    <span>{bullet}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <HeroDashboardMock />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function HeroDashboardMock() {
  return (
    <SurfaceCard className="relative overflow-hidden p-5 sm:p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent/12 to-transparent" />
      <div className="relative space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-accentSoft">
              <BriefcaseBusiness className="h-4 w-4" />
              Domain: Marketing
            </div>
            <h3 className="mt-3 text-xl font-semibold text-text">Marketing Content Agent</h3>
            <p className="mt-1 text-sm text-muted">
              Prepares content, checks brand memory, and pauses for approval before publishing.
            </p>
          </div>

          <div className="rounded-full border border-warning/20 bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
            Waiting for approval
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/8 bg-black/20 p-4">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Memory scope</span>
                <span className="text-success">Policy check passed</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {["Company", "Marketing", "Agent", "Chat context"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1.5 text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/8 bg-black/20 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted">Recent runs</div>
                  <div className="mt-1 text-lg font-semibold text-text">Recent agent tasks</div>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent/10">
                  <ShieldCheck className="h-4 w-4 text-accentSoft" />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  ["Launch promo post", "Waiting for approval", "€24"],
                  ["Q2 content plan", "Run completed", "€18"],
                  ["Tone of voice audit", "Read-only mode", "€12"],
                ].map(([title, state, cost]) => (
                  <div
                    key={title}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                  >
                    <div>
                      <div className="text-sm text-text">{title}</div>
                      <div className="mt-1 text-xs text-muted">{state}</div>
                    </div>
                    <div className="font-[var(--font-mono)] text-sm text-accentSoft">{cost}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-muted">Cost this month</div>
              <div className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-text">€4,820</div>
              <div className="mt-2 h-2 rounded-full bg-white/[0.06]">
                <div className="h-2 w-[61%] rounded-full bg-gradient-to-r from-accent to-accentAlt" />
              </div>
              <div className="mt-2 text-xs text-muted">61% of team budget limit</div>
            </div>

            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm text-muted">Approval queue</div>
              <div className="mt-3 space-y-3">
                {[
                  "Publish promo post",
                  "Update landing page CTA",
                  "Export campaign report",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-black/20 px-3 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-xs text-text">
                      {index + 1}
                    </div>
                    <div className="text-sm text-text">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted">Policy status</div>
                <div className="flex items-center gap-2 text-xs text-success">
                  <span className="h-2 w-2 animate-pulse-glow rounded-full bg-success" />
                  Active
                </div>
              </div>
              <div className="mt-3 space-y-2 text-sm text-muted">
                <div className="flex justify-between">
                  <span>Allowed tools</span>
                  <span className="text-text">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Write actions</span>
                  <span className="text-warning">Approve required</span>
                </div>
                <div className="flex justify-between">
                  <span>Budget guardrails</span>
                  <span className="text-text">Enabled</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {siteContent.hero.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/8 bg-white/[0.03] px-4 py-4"
            >
              <div className="text-xs uppercase tracking-[0.22em] text-muted">{item.label}</div>
              <div className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-text">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SurfaceCard>
  );
}
