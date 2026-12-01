import { ArrowUpRight, Building2, Check, Rocket, ShoppingBag, Store } from "lucide-react";

import { Reveal, SpotlightCard } from "@/components/shared/MotionPrimitives";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppShell } from "@/context/useAppShell";
import { BUSINESS_SOLUTIONS, type BusinessSolution } from "@/data/services";
import { cn } from "@/lib/utils";

function SolutionIcon({
  id,
  className,
}: {
  id: BusinessSolution["id"];
  className?: string;
}) {
  switch (id) {
    case "startups":
      return <Rocket className={className} />;
    case "small-businesses":
      return <Store className={className} />;
    case "ecommerce":
      return <ShoppingBag className={className} />;
    case "enterprise":
    default:
      return <Building2 className={className} />;
  }
}

export function SolutionsSection() {
  const { openInquiryModal } = useAppShell();

  return (
    <section
      id="solutions"
      className="relative scroll-mt-20 border-y border-border/70 bg-surface-subtle/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:pl-14 md:pr-8 lg:pl-16 lg:pr-10 min-[1400px]:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            badge="BUSINESS SOLUTIONS"
            title="Tailored technology & marketing packages for every stage of growth."
            description="Whether you are launching your first MVP, scaling local leads, optimizing an online store, or modernizing enterprise systems, we align every deliverable to business outcomes."
          />

          <Button
            variant="outline"
            type="button"
            onClick={() => openInquiryModal("Web Development")}
            className="group h-10 shrink-0 cursor-pointer rounded-xl border-border/85 px-4 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:bg-background sm:text-sm"
          >
            <span>Request Custom Plan</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
          {BUSINESS_SOLUTIONS.map((solution, idx) => {
            const isNavy = solution.surface === "navy";

            return (
              <Reveal key={solution.id} delay={0.04 + idx * 0.05} className="min-w-0">
                <SpotlightCard
                  surface={isNavy ? "navy" : "light"}
                  spotlightColor={
                    isNavy
                      ? "rgba(255, 255, 255, 0.05)"
                      : "rgba(37, 99, 235, 0.05)"
                  }
                  className={cn(
                    "relative flex h-full flex-col justify-between overflow-hidden p-6 text-left sm:p-8",
                    isNavy
                      ? "border-white/12 bg-brand-navy text-white hover:border-blue-400/35 hover:shadow-xl hover:shadow-black/35"
                      : "border-border/85 bg-card hover:border-brand-blue/35 hover:shadow-lg hover:shadow-brand-navy/5 dark:hover:shadow-black/35"
                  )}
                >
                  {isNavy && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-brand-violet/20 blur-3xl"
                    />
                  )}

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
                            isNavy
                              ? "border border-blue-400/30 bg-brand-blue/20 text-blue-300"
                              : "bg-brand-blue/10 text-brand-blue group-hover:bg-brand-blue group-hover:text-white dark:bg-blue-500/20 dark:text-blue-300"
                          )}
                        >
                          <SolutionIcon id={solution.id} className="size-5" />
                        </span>

                        <span
                          className={cn(
                            "font-mono text-xs font-semibold tracking-wider",
                            isNavy ? "text-blue-300" : "text-muted-foreground"
                          )}
                        >
                          {solution.number}
                        </span>
                      </div>

                      <Badge
                        variant={isNavy ? "outline" : "secondary"}
                        className={cn(
                          "rounded-full px-3 py-0.5 text-[11px] font-semibold",
                          isNavy
                            ? "border-violet-400/30 bg-violet-500/15 text-violet-200"
                            : "text-brand-violet dark:text-violet-300"
                        )}
                      >
                        {solution.stageBadge}
                      </Badge>
                    </div>

                    <div>
                      <h3
                        className={cn(
                          "text-xl font-bold tracking-tight transition-colors",
                          isNavy
                            ? "text-white group-hover:text-blue-300"
                            : "text-foreground group-hover:text-brand-blue"
                        )}
                      >
                        {solution.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 text-xs font-semibold uppercase tracking-[0.08em]",
                          isNavy
                            ? "text-blue-300"
                            : "text-brand-blue dark:text-blue-400"
                        )}
                      >
                        {solution.summary}
                      </p>
                      <p
                        className={cn(
                          "mt-3 text-sm leading-relaxed",
                          isNavy ? "text-slate-300" : "text-muted-foreground"
                        )}
                      >
                        {solution.description}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                      {solution.capabilities.map((item) => (
                        <li
                          key={item}
                          className={cn(
                            "flex items-center gap-2 text-sm font-medium",
                            isNavy ? "text-slate-100" : "text-foreground/90"
                          )}
                        >
                          <Check
                            className={cn(
                              "size-4 shrink-0",
                              isNavy
                                ? "text-blue-400"
                                : "text-brand-blue dark:text-blue-400"
                            )}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={cn(
                      "relative z-10 mt-6 flex items-center justify-between border-t pt-4",
                      isNavy ? "border-white/12" : "border-border/70"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px] font-medium uppercase tracking-wider",
                        isNavy ? "text-slate-400" : "text-muted-foreground"
                      )}
                    >
                      Scope &amp; Timeline in 24h
                    </span>

                    <Button
                      type="button"
                      variant={isNavy ? "default" : "ghost"}
                      size="sm"
                      onClick={() => openInquiryModal(solution.inquiryTopic)}
                      className={cn(
                        "group/btn h-9 cursor-pointer rounded-xl px-3.5 text-xs font-semibold",
                        isNavy
                          ? "bg-brand-blue text-white shadow-sm shadow-blue-600/25 hover:bg-blue-500"
                          : "text-brand-blue hover:bg-brand-blue/10 hover:text-brand-blue dark:text-blue-400"
                      )}
                    >
                      <span>{solution.ctaLabel}</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Button>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
