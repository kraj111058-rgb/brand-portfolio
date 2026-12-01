import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  WHY_CHOOSE_US_FEATURES,
  type WhyChooseUsFeature,
} from "@/data/whyChooseUs";
import { EASE_CURVE, VIEWPORT_CONFIG } from "@/lib/motion";

const CLUTCH_STARS = [0, 1, 2, 3, 4] as const;

function ClutchReviewPhone() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        ease: EASE_CURVE,
      }}
      className="order-1 mx-auto w-full max-w-[235px] sm:col-span-2 sm:max-w-[260px] lg:order-2 lg:col-span-1 lg:max-w-[275px]"
    >
      {/* Minimalist Smartphone Silhouette */}
      <div
        aria-label="4.9 out of 5 rating across 95+ verified Clutch client reviews"
        className="relative flex flex-col rounded-[38px] border-[3px] border-slate-300/85 bg-gradient-to-b from-slate-100 via-white to-slate-100 p-2.5 shadow-[0_24px_55px_-16px_rgba(15,23,42,0.16)] dark:border-slate-700/90 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 dark:shadow-[0_24px_55px_-16px_rgba(0,0,0,0.65)]"
      >
        {/* Top Earpiece & Camera Chin */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-1.5 pt-2 pb-3"
        >
          <span className="size-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-1 w-10 rounded-full bg-slate-300/90 dark:bg-slate-700" />
          </div>
        </div>

        {/* Clean Inner Display */}
        <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-slate-200/90 bg-white px-4 dark:border-white/10 dark:bg-slate-950 sm:h-[360px] lg:h-[395px]">
          <div className="w-full max-w-[196px] rounded-xl border border-slate-200/85 bg-white px-4 py-4 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.12)] dark:border-white/12 dark:bg-brand-navy-elevated dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-center gap-3">
              {/* Crisp Clutch Emblem */}
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="size-8 shrink-0"
              >
                <path
                  d="M26.17 10.64A11 11 0 1 0 26.17 25.36"
                  className="stroke-[#17313B] dark:stroke-slate-200"
                  strokeWidth="5.75"
                  strokeLinecap="butt"
                />
                <circle cx="18" cy="18" r="4.25" fill="#FF3D2E" />
              </svg>

              <div className="min-w-0 text-left">
                <div
                  className="flex items-center gap-0.5"
                  aria-hidden="true"
                >
                  {CLUTCH_STARS.map((star) => (
                    <svg
                      key={star}
                      viewBox="0 0 20 20"
                      fill="#FF3D2E"
                      className="size-3.5 shrink-0"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.366 2.445a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.366-2.446a1 1 0 0 0-1.176 0l-3.366 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.065 9.384c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 0 0 .95-.69l1.286-3.957Z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-600 dark:text-slate-300">
                  95+ REVIEWS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Home Button Chin */}
        <div
          aria-hidden="true"
          className="mx-auto my-2.5 size-9 rounded-full border border-slate-300/90 bg-gradient-to-b from-slate-100 to-white shadow-inner dark:border-slate-700 dark:from-slate-800 dark:to-slate-900"
        />
      </div>
    </motion.div>
  );
}

interface FeatureRowProps {
  feature: WhyChooseUsFeature;
  index: number;
}

function FeatureRow({ feature, index }: FeatureRowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: EASE_CURVE,
      }}
      className="group flex items-start gap-4 text-left"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-md shadow-brand-blue/25 ring-4 ring-brand-blue/10 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-brand-blue/30 dark:ring-brand-blue/20 sm:size-[50px]"
      >
        <CheckCircle2 className="size-6 stroke-[1.75]" />
      </span>

      <div className="min-w-0">
        <h3 className="text-base font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-brand-blue sm:text-[17px] dark:group-hover:text-blue-400">
          {feature.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export function WhyChooseUsSection() {
  const leftFeatures = WHY_CHOOSE_US_FEATURES.filter((item) => item.side === "left");
  const rightFeatures = WHY_CHOOSE_US_FEATURES.filter((item) => item.side === "right");

  return (
    <section
      id="why-us"
      className="relative scroll-mt-20 border-t border-border/70 bg-background py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:pl-14 md:pr-8 lg:pl-16 lg:pr-10 min-[1400px]:px-8">
        <SectionHeading
          align="center"
          badge="WHY CHOOSE US"
          title="Why Choose Us as Your Development Partner?"
          description="Proven engineering expertise, responsive communication, and transparent delivery backed by verified client trust."
          className="max-w-3xl"
        />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_275px_minmax(0,1fr)] lg:items-center xl:gap-x-12">
          {/* Left Column — 4 Feature Rows */}
          <div className="order-2 space-y-7 sm:space-y-8 lg:order-1 lg:space-y-9">
            {leftFeatures.map((feature, index) => (
              <FeatureRow key={feature.id} feature={feature} index={index} />
            ))}
          </div>

          {/* Center Column — Verified Reviews Smartphone Frame */}
          <ClutchReviewPhone />

          {/* Right Column — 4 Feature Rows */}
          <div className="order-3 space-y-7 sm:space-y-8 lg:order-3 lg:space-y-9">
            {rightFeatures.map((feature, index) => (
              <FeatureRow
                key={feature.id}
                feature={feature}
                index={index + leftFeatures.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
