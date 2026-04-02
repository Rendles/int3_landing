import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteContent } from "@/content/site-content";

export function FinalCtaSection() {
  return (
    <section id="final-cta" className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SurfaceCard className="relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-accent/10 to-transparent lg:block" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-xs uppercase tracking-[0.22em] text-accentSoft">
                  <ShieldCheck className="h-4 w-4" />
                  Final CTA
                </div>
                <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.05em] text-text sm:text-4xl lg:text-[3.4rem] lg:leading-[1.02]">
                  {siteContent.finalCta.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
                  {siteContent.finalCta.description}
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">{siteContent.finalCta.note}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="mailto:hello@int3grate.ai"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7b9dff] hover:shadow-glow"
                >
                  {siteContent.finalCta.primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="mailto:hello@int3grate.ai?subject=%D0%9F%D0%B8%D0%BB%D0%BE%D1%82%20Int3grate"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
                >
                  {siteContent.finalCta.secondary}
                </Link>
              </div>
            </div>
          </SurfaceCard>
        </Reveal>
      </Container>
    </section>
  );
}
