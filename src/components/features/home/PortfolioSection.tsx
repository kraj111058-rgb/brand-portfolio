import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { CaseStudyDialog } from "@/components/features/home/CaseStudyDialog";
import { CaseStudyPreview } from "@/components/features/home/CaseStudyPreview";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CASE_STUDIES, PORTFOLIO_CATEGORIES, type CaseStudy } from "@/data/portfolio";
import { EASE_CURVE, SPRINGS, TRANSITIONS, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
  onSelect: (study: CaseStudy) => void;
}

function CaseStudyCard({ study, index, onSelect }: CaseStudyCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: EASE_CURVE,
      }}
      className="min-w-0 h-full"
    >
      <motion.article
        data-cursor="view"
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={SPRINGS.tactile}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card text-left shadow-xs transition-[box-shadow,border-color,background-color] duration-300 focus-within:ring-2 focus-within:ring-brand-blue/40 hover:border-border hover:shadow-xl hover:shadow-brand-navy/8 dark:hover:shadow-black/45"
      >
        {/* Top Flush Showcase Image + Frosted Industry Pill */}
        <CaseStudyPreview study={study} variant="card" />

        {/* Structured Editorial Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
          <div>
            <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-blue sm:text-[1.22rem]">
              <button
                type="button"
                onClick={() => onSelect(study)}
                className="cursor-pointer text-left focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
              >
                {study.title}
                <span className="sr-only">
                  {" "}
                  — View case study for {study.client}
                </span>
              </button>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {study.summary}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-border/65 pt-4">
              {study.outcomes.slice(0, 3).map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground/85 sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue dark:bg-brand-blue/20 dark:text-blue-400"
                  >
                    <Check className="size-3 stroke-[2.5]" />
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-center justify-end pt-1">
            <span className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-brand-blue/25 transition-all duration-200 group-hover:bg-brand-blue-hover group-hover:shadow-md group-hover:shadow-brand-blue/30 sm:px-4.5 sm:py-2.5 sm:text-[13px]">
              <span>View Case Study</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/70 bg-background py-16 sm:py-20 lg:py-28"
    >
      {/* Subtle architectural backdrop framing the centered editorial header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(37,99,235,0.06),rgba(124,58,237,0.04)_45%,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(59,130,246,0.12),rgba(139,92,246,0.08)_45%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_85%_at_50%_15%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.045)_1px,transparent_1px)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:pl-14 md:pr-8 lg:pl-16 lg:pr-10 min-[1400px]:px-8">
        <SectionHeading
          align="center"
          badge="SELECTED WORK"
          title="Our Work & Case Studies"
          description="Explore our portfolio of web applications, mobile apps, custom software, and AI-powered solutions developed for businesses across various industries."
          className="max-w-3xl"
        />

        <Tabs
          value={activeCategory}
          onValueChange={(value) => {
            if (typeof value === "string") setActiveCategory(value);
          }}
          className="mt-9 sm:mt-11"
        >
          <TabsList className="mx-auto flex h-auto w-full flex-wrap items-center justify-center gap-2 rounded-none border-0 bg-transparent p-0 shadow-none sm:gap-2.5">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const label =
                category === "All"
                  ? `All Projects (${CASE_STUDIES.length})`
                  : category;

              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className={cn(
                    "relative z-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:px-4.5 sm:py-2 sm:text-[13px]",
                    isActive
                      ? "border-transparent text-white shadow-none data-[active]:border-transparent data-[active]:bg-transparent data-[active]:text-white data-[active]:shadow-none"
                      : "border-border/80 bg-card text-foreground/75 shadow-2xs hover:border-brand-blue/35 hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={SPRINGS.tactile}
                      className="absolute inset-0 -z-10 rounded-full bg-brand-blue shadow-sm shadow-brand-blue/25"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value={activeCategory} className="mt-2 sm:mt-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={TRANSITIONS.tabSwitch}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
              >
                {filteredStudies.map((study, index) => (
                  <CaseStudyCard
                    key={study.id}
                    study={study}
                    index={index}
                    onSelect={setSelectedStudy}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </TabsContent>
        </Tabs>
      </div>

      <CaseStudyDialog
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
}
