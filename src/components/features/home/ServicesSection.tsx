import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { OfficialTechLogo } from "@/components/features/home/TechStackSection";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useAppShell } from "@/context/useAppShell";
import { SERVICES, type ServiceItem } from "@/data/services";
import { SPRINGS } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SERVICE_TILE_STYLES: Record<string, string> = {
  "web-development":
    "bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-600/25",
  "software-apps":
    "bg-gradient-to-br from-violet-500 to-purple-700 shadow-violet-600/25",
  "seo-services":
    "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-600/25",
  "digital-marketing":
    "bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-600/25",
  "ui-ux-branding":
    "bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-fuchsia-600/25",
  "ecommerce-solutions":
    "bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-600/25",
  "ai-automation":
    "bg-gradient-to-br from-indigo-500 to-purple-600 shadow-indigo-600/25",
  "cloud-it-solutions":
    "bg-gradient-to-br from-sky-500 to-blue-600 shadow-sky-600/25",
};

function ServiceIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    /* Web Development — Browser Window + Code Brackets </> */
    case "web-development":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path d="M2.5 8.5h19" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="5.5" cy="6.25" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="6.25" r="0.8" fill="#FFFFFF" />
          <path
            d="m9.5 12-2.2 2.2L9.5 16.4M14.5 12l2.2 2.2-2.2 2.2M12.8 11.4l-1.6 5.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* Software & Apps — Overlapping Desktop Window & Mobile Device */
    case "software-apps":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="3"
            y="4.5"
            width="13.5"
            height="11.5"
            rx="2.5"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path d="M6 8.5h7.5M6 11.5h4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <rect
            x="13.5"
            y="8.5"
            width="7.5"
            height="12"
            rx="2"
            fill="#FFFFFF"
            fillOpacity="0.32"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <circle cx="17.25" cy="18" r="0.85" fill="#FFFFFF" />
        </svg>
      );

    /* SEO Services — Search Lens + Ascending Ranking Bars */
    case "seo-services":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle
            cx="10.5"
            cy="10.5"
            r="6.5"
            fill="#FFFFFF"
            fillOpacity="0.18"
            stroke="#FFFFFF"
            strokeWidth="1.7"
          />
          <path
            d="M8 12.6v-2M10.5 12.6V8.8M13 12.6V7.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="m15.3 15.3 5 5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    /* Digital Marketing — Target Bullseye + Upward Growth Arrow */
    case "digital-marketing":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle
            cx="11"
            cy="13"
            r="7.5"
            fill="#FFFFFF"
            fillOpacity="0.16"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <circle cx="11" cy="13" r="4.2" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.85" />
          <circle cx="11" cy="13" r="1.4" fill="#FFFFFF" />
          <path
            d="M12.5 11.5 20 4M16.2 4H20v3.8"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* UI/UX & Branding — Pen Nib + Vector Bezier Curve Nodes */
    case "ui-ux-branding":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 16.5C4.5 10.5 9.5 6.5 16.5 6.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="2.5 2.5"
          />
          <rect x="3" y="15.5" width="3.5" height="3.5" rx="0.8" fill="#FFFFFF" />
          <rect x="15.5" y="4.5" width="3.5" height="3.5" rx="0.8" fill="#FFFFFF" />
          <path
            d="M13 11.5 19.5 13l-2.8 6.5-5.5-2.2 1.8-5.8Z"
            fill="#FFFFFF"
            fillOpacity="0.24"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="15.2" r="1.1" fill="#FFFFFF" />
        </svg>
      );

    /* E-commerce Solutions — Storefront Awning & Checkout Bag */
    case "ecommerce-solutions":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4 9.5h16l-1.1 9.5a2 2 0 0 1-2 1.8H7.1a2 2 0 0 1-2-1.8L4 9.5Z"
            fill="#FFFFFF"
            fillOpacity="0.22"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 9.5V7a3.5 3.5 0 0 1 7 0v2.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 14.5 11.3 16.3l3.6-3.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* AI & Automation — Connected Neural Spark & Workflow Nodes */
    case "ai-automation":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 4.5c.8 4.1 3.4 6.7 7.5 7.5-4.1.8-6.7 3.4-7.5 7.5-.8-4.1-3.4-6.7-7.5-7.5 4.1-.8 6.7-3.4 7.5-7.5Z"
            fill="#FFFFFF"
            fillOpacity="0.28"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="5.5" cy="5.5" r="1.4" fill="#FFFFFF" />
          <circle cx="18.5" cy="18.5" r="1.4" fill="#FFFFFF" />
          <path d="M6.8 6.8 8.6 8.6M15.4 15.4l1.8 1.8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    /* Cloud & IT Solutions — Cloud Canopy + Connected Infra Nodes */
    case "cloud-it-solutions":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M7.2 15.5h9.8a3.4 3.4 0 0 0 .5-6.76A5 5 0 0 0 7.9 7.8a3.8 3.8 0 0 0-.7 7.7Z"
            fill="#FFFFFF"
            fillOpacity="0.22"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 15.5v3M7.5 19h9" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="7.5" cy="19" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="19" r="1.2" fill="#FFFFFF" />
          <circle cx="16.5" cy="19" r="1.2" fill="#FFFFFF" />
        </svg>
      );
  }
}

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onSelect: (topic: string) => void;
}

function ServiceCard({ service, index, onSelect }: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const numberLabel = String(index + 1).padStart(2, "0");
  const iconTileClass =
    SERVICE_TILE_STYLES[service.id] ?? SERVICE_TILE_STYLES["web-development"];

  return (
    <Reveal delay={0.04 + index * 0.04} className="min-w-0 h-full">
      <motion.button
        type="button"
        onClick={() => onSelect(service.inquiryTopic)}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={SPRINGS.tactile}
        className="group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 text-left shadow-2xs transition-[border-color,box-shadow] duration-300 hover:border-brand-blue/35 hover:shadow-xl hover:shadow-brand-navy/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue sm:p-7 dark:border-white/10 dark:bg-brand-navy-elevated/90 dark:hover:border-blue-400/35 dark:hover:shadow-black/45"
      >
        <div>
          {/* Top Row: Custom Bespoke Gradient Icon Tile + Index Pill */}
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "inline-flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md ring-1 ring-inset ring-white/25 transition-transform duration-300 group-hover:scale-105",
                iconTileClass
              )}
            >
              <ServiceIcon id={service.id} className="size-7.75" />
            </span>

            <span className="inline-flex items-center rounded-full border border-brand-blue/12 bg-brand-blue/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-tight text-brand-blue dark:border-blue-400/20 dark:bg-blue-500/15 dark:text-blue-300">
              {numberLabel}
            </span>
          </div>

          {/* Service Title & Concise Summary */}
          <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-brand-blue sm:text-xl dark:group-hover:text-blue-400">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>
        </div>

        {/* Bottom Hairline + Monochrome Tech/Tool Icons */}
        <div className="mt-6 flex items-center gap-4 border-t border-border/70 pt-4 dark:border-white/10">
          {service.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              title={tech}
              aria-label={tech}
              className="inline-flex items-center justify-center text-slate-400 opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:text-slate-400"
            >
              <OfficialTechLogo name={tech} className="size-6.25" />
            </span>
          ))}
        </div>
      </motion.button>
    </Reveal>
  );
}

export function ServicesSection() {
  const { openInquiryModal } = useAppShell();

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-background py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:pl-14 md:pr-8 lg:pl-16 lg:pr-10 min-[1400px]:px-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            badge="WHAT WE DO"
            title="Engineering digital experiences that move businesses forward."
            description="From custom websites and software apps to SEO, digital marketing, AI automation, and cloud infrastructure, we help ambitious brands scale online."
          />

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-blue-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelect={openInquiryModal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
