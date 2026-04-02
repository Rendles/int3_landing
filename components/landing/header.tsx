"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { siteContent } from "@/content/site-content";

export function Header() {
  const sections = useMemo(() => siteContent.nav.map((item) => item.id), []);
  const [active, setActive] = useState<(typeof siteContent.nav)[number]["id"]>(sections[0]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();

    const observers = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .map((element) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              const id = entry.target.id as (typeof siteContent.nav)[number]["id"];
              setActive(id);
            }
          },
          { rootMargin: "-35% 0px -55% 0px", threshold: 0.1 }
        );

        observer.observe(element as Element);
        return observer;
      });

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sections]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled && "border-b border-white/8 bg-[#07101f]/78 backdrop-blur-xl"
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="#top" className="flex items-center gap-3" aria-label="Int3grate">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-semibold tracking-[0.2em] text-accentSoft">
            I3
          </div>
          <div>
            <div className="text-base font-semibold tracking-[-0.03em] text-text">Int3grate</div>
            <div className="hidden text-xs text-muted sm:block">Managed AI work</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] px-2 py-2 lg:flex">
          {siteContent.nav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm text-muted transition-all duration-200 hover:text-text",
                active === item.id && "bg-white/[0.06] text-text"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#final-cta"
          className="inline-flex items-center justify-center rounded-full border border-accent/20 bg-accent px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7b9dff] hover:shadow-glow"
        >
          {siteContent.hero.primaryCta}
        </Link>
      </Container>
    </header>
  );
}
