import { Container } from "@/components/ui/container";
import { siteContent } from "@/content/site-content";

export function LogoStrip() {
  return (
    <section className="mask-divider mt-20 sm:mt-24">
      <Container>
        <div className="rounded-[2rem] border border-white/8 bg-white/[0.02] px-6 py-5">
          <div className="text-center text-xs uppercase tracking-[0.26em] text-muted">
            For teams rolling out AI as an operating system of work, not a side experiment
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 text-center text-sm font-medium text-muted sm:grid-cols-3 lg:grid-cols-6">
            {siteContent.logos.map((logo) => (
              <div
                key={logo}
                className="rounded-2xl border border-white/6 bg-black/10 px-4 py-3 tracking-[0.16em]"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
