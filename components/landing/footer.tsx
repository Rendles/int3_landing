import Link from "next/link";
import { Linkedin, Mail, MoveRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteContent } from "@/content/site-content";

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-semibold tracking-[0.2em] text-accentSoft">
                I3
              </div>
              <div>
                <div className="text-base font-semibold tracking-[-0.03em] text-text">
                  {siteContent.brand.name}
                </div>
                <div className="text-sm text-muted">{siteContent.brand.tagline}</div>
              </div>
            </div>
            <div className="mt-6 text-sm text-muted">{siteContent.footer.copyright}</div>
          </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <div>
              <div className="text-xs uppercase tracking-[0.24em] text-muted">Sections</div>
              <div className="mt-4 space-y-3">
                {siteContent.footer.links.map((link) => (
                  <Link
                    key={link}
                    href={`#${link === "Capabilities" ? "pillars" : link === "Security" ? "security" : link === "Dashboard" ? "dashboard" : "faq"}`}
                    className="flex items-center gap-2 text-sm text-text transition-colors hover:text-accentSoft"
                  >
                    {link}
                    <MoveRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-muted">Contact</div>
              <div className="mt-4 space-y-3">
                <Link
                  href={`mailto:${siteContent.footer.contact}`}
                  className="flex items-center gap-2 text-sm text-text transition-colors hover:text-accentSoft"
                >
                  <Mail className="h-4 w-4" />
                  {siteContent.footer.contact}
                </Link>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-muted">Social</div>
              <div className="mt-4 space-y-3">
                <Link
                  href="https://www.linkedin.com"
                  className="flex items-center gap-2 text-sm text-text transition-colors hover:text-accentSoft"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
