"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { cn } from "@/lib/cn";
import { siteContent } from "@/content/site-content";

export function FaqSection() {
  const [open, setOpen] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="mask-divider py-24 sm:py-28">
      <Container className="max-w-5xl">
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.faq.eyebrow}
            title={siteContent.faq.title}
            description="No marketing fog. Just what matters before a pilot and rollout."
            align="center"
          />
        </Reveal>

        <div className="mt-12 space-y-4">
          {siteContent.faq.items.map((item, index) => {
            const expanded = index === open;

            return (
              <Reveal key={item.question} delay={index * 0.03}>
                <SurfaceCard className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={expanded}
                  >
                    <span className="text-lg font-medium tracking-[-0.02em] text-text">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted transition-transform duration-300",
                        expanded && "rotate-180 text-text"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        key="content"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? {} : { height: "auto", opacity: 1 }}
                        exit={reduceMotion ? {} : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/8 px-6 pb-6 pt-4 text-sm leading-7 text-muted">
                          {item.answer}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
