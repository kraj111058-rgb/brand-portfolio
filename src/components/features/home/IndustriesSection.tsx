import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Layers2,
  Megaphone,
  ShoppingBag,
} from "lucide-react";

import digitalMarketingImg from "@/assets/industries/digital-marketing.png";
import ecommerceImg from "@/assets/industries/ecommerce-retail.png";
import educationImg from "@/assets/industries/education-edtech.png";
import healthcareImg from "@/assets/industries/healthcare.png";
import saasImg from "@/assets/industries/saas-enterprise.png";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES_WE_SERVE, type IndustryItem } from "@/data/industries";
import { EASE_CURVE, SPRINGS, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

const INDUSTRY_IMAGES: Record<IndustryItem["id"], string> = {
  healthcare: healthcareImg,
  "ecommerce-retail": ecommerceImg,
  "education-edtech": educationImg,
  "digital-marketing": digitalMarketingImg,
  "saas-enterprise": saasImg,
};

function IndustryIcon({
  id,
  className,
}: {
  id: IndustryItem["id"];
  className?: string;
}) {
  switch (id) {
    case "healthcare":
      return <HeartPulse className={className} />;
    case "ecommerce-retail":
      return <ShoppingBag className={className} />;
    case "education-edtech":
      return <GraduationCap className={className} />;
    case "digital-marketing":
      return <Megaphone className={className} />;
    case "saas-enterprise":
      return <Layers2 className={className} />;
  }
}

function IndustryVisualScene({
  id,
  title,
}: {
  id: IndustryItem["id"];
  title: string;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-[#0a1532] shadow-inner md:aspect-auto md:h-full md:min-h-[240px]">
      <img
        src={INDUSTRY_IMAGES[id]}
        alt={`${title} digital solutions showcase`}
        loading="lazy"
        decoding="async"
        className="size-full object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09132e]/45 via-transparent to-transparent ring-1 ring-inset ring-white/10"
      />
    </div>
  );
}

interface IndustryShowcaseRowProps {
  industry: IndustryItem;
  index: number;
  isActive: boolean;
  onActivate: (id: IndustryItem["id"]) => void;
}

function IndustryShowcaseRow({
  industry,
  index,
  isActive,
  onActivate,
}: IndustryShowcaseRowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      id={`industry-${industry.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.45,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.25),
        ease: EASE_CURVE,
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      onMouseEnter={() => onActivate(industry.id)}
      onFocus={() => onActivate(industry.id)}
      className={cn(
        "group scroll-mt-28 overflow-hidden rounded-2xl border transition-[border-color,background-color,box-shadow] duration-300 ring-1 ring-inset ring-white/[0.06]",
        isActive
          ? "border-blue-400/50 bg-[#172b5c] shadow-[0_20px_50px_-15px_rgba(37,99,235,0.32)]"
          : "border-white/14 bg-[#12224c] shadow-lg shadow-black/20 hover:border-blue-400/40 hover:bg-[#172b5c]"
      )}
    >
      <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
        {/* Copy Column */}
        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6 lg:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold tracking-widest text-sky-300">
                {industry.number}
              </span>
              <span className="inline-flex size-9 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/15 text-sky-300 transition-all duration-300 group-hover:scale-105 group-hover:border-blue-400 group-hover:bg-brand-blue group-hover:text-white">
                <IndustryIcon id={industry.id} className="size-4" />
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-sky-200 sm:text-xl">
              {industry.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-200/85">
              {industry.description}
            </p>
          </div>

          <p className="mt-5 border-t border-white/12 pt-3.5 text-xs font-medium tracking-wide text-sky-300/90">
            {industry.focusAreas}
          </p>
        </div>

        {/* Distinct Visual Identity Preview */}
        <div className="flex items-stretch p-3 pt-0 sm:p-4 sm:pt-0 md:col-span-6 md:pt-3 lg:p-4">
          <IndustryVisualScene id={industry.id} title={industry.title} />
        </div>
      </div>
    </motion.article>
  );
}

export function IndustriesSection() {
  const [activeId, setActiveId] = useState<IndustryItem["id"]>(
    INDUSTRIES_WE_SERVE[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  const handleSelectSector = (id: IndustryItem["id"]) => {
    setActiveId(id);
    const target = document.getElementById(`industry-${id}`);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      id="industries"
      data-surface="navy"
      className="relative isolate scroll-mt-20 overflow-x-clip border-y border-white/12 bg-[linear-gradient(155deg,#0c1938_0%,#11224d_48%,#131c46_100%)] py-16 sm:py-20 lg:py-28"
    >
      {/* Luminous Architectural Backdrop & Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/5 size-[440px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute right-1/6 bottom-0 size-[420px] rounded-full bg-violet-500/18 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_35%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:pl-14 md:pr-8 lg:pl-16 lg:pr-10 min-[1400px]:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Sticky Editorial Left Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              surface="navy"
              badge="INDUSTRIES WE SERVE"
              title="Digital solutions tailored for real industry needs."
              description="We adapt software engineering, user workflows, and digital marketing strategies to the operational demands of high-growth sectors."
            />

            {/* Desktop Interactive Sector Directory */}
            <Reveal delay={0.1} className="mt-8 hidden lg:block">
              <nav
                aria-label="Industries directory"
                className="divide-y divide-white/10 border-y border-white/12"
              >
                {INDUSTRIES_WE_SERVE.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSector(item.id)}
                      className={cn(
                        "group flex w-full cursor-pointer items-center justify-between px-2.5 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60",
                        isActive
                          ? "bg-white/[0.06] text-white"
                          : "text-slate-300/75 hover:bg-white/[0.03] hover:text-white"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "font-mono text-[11px] font-semibold transition-colors",
                            isActive ? "text-sky-300" : "text-slate-400"
                          )}
                        >
                          {item.number}
                        </span>
                        <span
                          className={cn(
                            "text-sm tracking-tight",
                            isActive ? "font-semibold" : "font-medium"
                          )}
                        >
                          {item.title}
                        </span>
                      </span>

                      <motion.span
                        animate={{
                          x: prefersReducedMotion || isActive ? 0 : -4,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : SPRINGS.tactile
                        }
                        className="text-sky-300"
                      >
                        <ArrowRight className="size-3.5" />
                      </motion.span>
                    </button>
                  );
                })}
              </nav>
            </Reveal>
          </div>

          {/* Right Editorial Split Showcase Stream */}
          <div className="space-y-5 lg:col-span-8">
            {INDUSTRIES_WE_SERVE.map((industry, idx) => (
              <IndustryShowcaseRow
                key={industry.id}
                industry={industry}
                index={idx}
                isActive={activeId === industry.id}
                onActivate={setActiveId}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
