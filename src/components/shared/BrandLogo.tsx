import nexvionLogoDark from "@/assets/brand/nexvion-logo-dark.png";
import nexvionLogoLight from "@/assets/brand/nexvion-logo.png";
import { BRAND_INFO } from "@/data/brand";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  surface?: "auto" | "light" | "navy";
  className?: string;
}

export function BrandLogo({ surface = "auto", className }: BrandLogoProps) {
  return (
    <a
      href="#"
      aria-label={`${BRAND_INFO.name} — ${BRAND_INFO.slogan}`}
      className="group inline-flex shrink-0 items-center rounded-lg text-left transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {surface !== "navy" && (
        <img
          src={nexvionLogoLight}
          alt={`${BRAND_INFO.shortName} — ${BRAND_INFO.slogan}`}
          width={1559}
          height={470}
          decoding="async"
          className={cn(
            "h-12 w-auto object-contain sm:h-14",
            surface === "auto" && "dark:hidden",
            className
          )}
        />
      )}

      {surface !== "light" && (
        <img
          src={nexvionLogoDark}
          alt={`${BRAND_INFO.shortName} — ${BRAND_INFO.slogan}`}
          width={1559}
          height={470}
          decoding="async"
          className={cn(
            "h-12 w-auto object-contain sm:h-14",
            surface === "auto" && "hidden dark:block",
            className
          )}
        />
      )}
    </a>
  );
}
