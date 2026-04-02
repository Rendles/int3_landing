"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BarChart3, CheckCheck, Lock, Shield, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { cn } from "@/lib/cn";
import { siteContent } from "@/content/site-content";

const tabIcons = {
  control: Shield,
  spend: BarChart3,
  approvals: CheckCheck,
  security: Lock,
} as const;

export function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<
    (typeof siteContent.dashboard.tabs)[number]["id"]
  >(siteContent.dashboard.tabs[0].id);
  const reduceMotion = useReducedMotion();

  const currentTab = useMemo(
    () => siteContent.dashboard.tabs.find((tab) => tab.id === activeTab) ?? siteContent.dashboard.tabs[0],
    [activeTab]
  );

  return (
    <section id="dashboard" className="mask-divider py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteContent.dashboard.eyebrow}
            title={siteContent.dashboard.title}
            description={siteContent.dashboard.description}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <SurfaceCard className="overflow-hidden p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.22em] text-accentSoft">
                    <Sparkles className="h-4 w-4" />
                    Dashboard view
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-text">
                    You see not only the result, but how the run actually happened
                  </h3>
                </div>

                <div
                  className="inline-flex rounded-full border border-white/8 bg-white/[0.03] p-1.5"
                  role="tablist"
                  aria-label="Dashboard tabs"
                >
                  {siteContent.dashboard.tabs.map((tab) => {
                    const Icon = tabIcons[tab.id];
                    const active = tab.id === activeTab;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition-all duration-200",
                          active ? "bg-white/[0.08] text-text" : "text-muted hover:text-text"
                        )}
                        role="tab"
                        aria-selected={active}
                      >
                        <Icon className="h-4 w-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 xl:grid-cols-[1.06fr_0.94fr]">
                <div className="grid gap-5">
                  <div className="grid gap-4 md:grid-cols-3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTab.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
                        exit={reduceMotion ? {} : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="contents"
                      >
                        {currentTab.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5"
                          >
                            <div className="text-sm text-muted">{metric.label}</div>
                            <div className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-text">
                              {metric.value}
                            </div>
                            <div className="mt-2 text-xs text-accentSoft">{metric.delta}</div>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[1.75rem] border border-white/8 bg-black/20 p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted">Cost by department</div>
                          <div className="mt-1 text-lg font-semibold text-text">Isolated domains and spend</div>
                        </div>
                        <div className="rounded-full border border-success/20 bg-success/10 px-3 py-1 text-xs text-success">
                          Budget guardrails
                        </div>
                      </div>

                      <div className="mt-5 space-y-4">
                        {siteContent.dashboard.departments.map((department) => (
                          <div key={department.name}>
                            <div className="mb-2 flex items-center justify-between text-sm">
                              <span className="text-text">{department.name}</span>
                              <div className="flex items-center gap-3">
                                <span className="font-[var(--font-mono)] text-muted">{department.spend}</span>
                                <span
                                  className={cn(
                                    "rounded-full px-2 py-1 text-[10px] uppercase tracking-[0.2em]",
                                    department.status === "stable" && "bg-success/10 text-success",
                                    department.status === "guarded" && "bg-warning/10 text-warning",
                                    department.status === "review" && "bg-danger/10 text-danger"
                                  )}
                                >
                                  {department.status}
                                </span>
                              </div>
                            </div>
                            <div className="h-2.5 rounded-full bg-white/[0.06]">
                              <div
                                className="h-2.5 rounded-full bg-gradient-to-r from-accent to-accentAlt"
                                style={{ width: `${department.value}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/8 bg-black/20 p-5">
                      <div className="text-sm text-muted">Top used tools</div>
                      <div className="mt-1 text-lg font-semibold text-text">Which tools AI actually uses</div>
                      <div className="mt-5 space-y-3">
                        {siteContent.dashboard.topTools.map((tool) => (
                          <div
                            key={tool.name}
                            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                          >
                            <span className="text-sm text-text">{tool.name}</span>
                            <span className="font-[var(--font-mono)] text-sm text-accentSoft">
                              {tool.usage}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5">
                  <div className="rounded-[1.75rem] border border-white/8 bg-black/20 p-5">
                    <div className="text-sm text-muted">Recent tasks</div>
                    <div className="mt-1 text-lg font-semibold text-text">What is happening right now</div>
                    <div className="mt-5 space-y-3">
                      {siteContent.dashboard.tasks.map((task) => (
                        <div
                          key={task.name}
                          className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-sm text-text">{task.name}</div>
                              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                                {task.dept}
                              </div>
                            </div>
                            <div className="font-[var(--font-mono)] text-sm text-accentSoft">{task.cost}</div>
                          </div>
                          <div className="mt-3 inline-flex rounded-full border border-white/8 px-3 py-1 text-xs text-muted">
                            {task.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-white/8 bg-black/20 p-5">
                      <div className="text-sm text-muted">Approval queue</div>
                      <div className="mt-4 space-y-3">
                        {siteContent.dashboard.approvals.map((item) => (
                          <div
                            key={item.actor + item.action}
                            className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                          >
                            <div className="text-sm font-medium text-text">{item.action}</div>
                            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                              {item.actor}
                            </div>
                            <div className="mt-3 text-xs text-muted">{item.evidence}</div>
                            <div className="mt-3 inline-flex rounded-full bg-warning/10 px-3 py-1 text-xs text-warning">
                              {item.level}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/8 bg-black/20 p-5">
                      <div className="text-sm text-muted">Recent run trace</div>
                      <div className="mt-4 space-y-3">
                        {siteContent.dashboard.trace.map((item, index) => (
                          <div key={item} className="flex gap-3">
                            <div className="mt-1 flex flex-col items-center">
                              <div className="h-3 w-3 rounded-full bg-accent" />
                              {index < siteContent.dashboard.trace.length - 1 ? (
                                <div className="mt-2 h-full w-px bg-gradient-to-b from-accent/60 to-transparent" />
                              ) : null}
                            </div>
                            <div className="pb-4 text-sm leading-6 text-muted">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SurfaceCard>
        </Reveal>
      </Container>
    </section>
  );
}
