import cartflowCommerceImg from "@/assets/portfolio/cartflow-commerce.jpg";
import finpulsePayImg from "@/assets/portfolio/finpulse-pay.jpg";
import medsyncCareImg from "@/assets/portfolio/medsync-care.jpg";
import scaleopsAiImg from "@/assets/portfolio/scaleops-ai.jpg";
import vaultguardLedgerImg from "@/assets/portfolio/vaultguard-ledger.jpg";
import voyageOsImg from "@/assets/portfolio/voyage-os.jpg";
import type { CaseStudy } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CASE_STUDY_IMAGES: Record<string, string> = {
  "finpulse-pay": finpulsePayImg,
  "medsync-care": medsyncCareImg,
  "voyage-os": voyageOsImg,
  "scaleops-ai": scaleopsAiImg,
  "cartflow-commerce": cartflowCommerceImg,
  "vaultguard-ledger": vaultguardLedgerImg,
};

interface CaseStudyPreviewProps {
  study: CaseStudy;
  variant?: "card" | "modal";
  className?: string;
}

export function CaseStudyPreview({
  study,
  variant = "modal",
  className,
}: CaseStudyPreviewProps) {
  const imageSrc = CASE_STUDY_IMAGES[study.id] ?? finpulsePayImg;
  const isCard = variant === "card";

  return (
    <div
      data-surface="navy"
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-brand-navy text-left",
        isCard
          ? "rounded-none border-b border-border/60"
          : "rounded-xl border border-white/12",
        className
      )}
    >
      <img
        src={imageSrc}
        alt={`${study.title} — ${study.industry} showcase for ${study.client}`}
        decoding="async"
        className="size-full object-cover object-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
      />

      {isCard && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-black/5 bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-tight text-brand-navy shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-950/90 dark:text-slate-100 sm:top-4 sm:left-4 sm:px-3 sm:text-xs">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-brand-blue"
          />
          <span className="truncate">{study.industry}</span>
        </div>
      )}
    </div>
  );
}
