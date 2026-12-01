import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  CloudCog,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Store,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { useAppShell } from "@/context/useAppShell";
import type { NavMenuGroup, NavMenuItemData } from "@/data/brand";
import { cn } from "@/lib/utils";

const MENU_ICON_MAP: Record<NavMenuItemData["icon"], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  search: Search,
  megaphone: Megaphone,
  palette: Palette,
  bot: Bot,
  cloud: CloudCog,
  users: Users,
  rocket: Rocket,
  store: Store,
  "shopping-bag": ShoppingBag,
  building: Building2,
  layers: Layers,
  briefcase: Briefcase,
};

export function HeaderSubmenu({ group }: { group: NavMenuGroup }) {
  const { openInquiryModal } = useAppShell();
  const isTwoColumns = group.columns === 2;
  const hasSpotlight = Boolean(group.spotlightTitle && group.spotlightCtaLabel);

  return (
    <div
      className={cn(
        "grid grid-cols-12 gap-4",
        !hasSpotlight
          ? isTwoColumns
            ? "w-[min(480px,calc(100vw-2rem))]"
            : "w-[min(360px,calc(100vw-2rem))]"
          : isTwoColumns
            ? "w-[min(740px,calc(100vw-2rem))]"
            : "w-[min(640px,calc(100vw-2rem))]"
      )}
    >
      <div
        className={cn(
          "flex flex-col",
          !hasSpotlight
            ? "col-span-12"
            : isTwoColumns
              ? "col-span-8"
              : "col-span-7"
        )}
      >
        <p className="px-2.5 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {group.heading}
        </p>

        <div
          className={cn(
            isTwoColumns ? "grid grid-cols-2 gap-1.5" : "flex flex-col gap-1"
          )}
        >
          {group.items.map((item) => {
            const Icon = MENU_ICON_MAP[item.icon];
            const hasDescription = Boolean(item.description);

            return (
              <NavigationMenuLink
                key={item.title}
                href={item.href}
                closeOnClick
                className={cn(
                  "group flex h-auto w-full rounded-xl border border-transparent text-left whitespace-normal transition-all duration-200 hover:translate-x-0.5 hover:border-brand-blue/25 hover:bg-muted/75",
                  hasDescription
                    ? "items-start gap-3 p-2.5"
                    : "items-center gap-2.5 px-2.5 py-2"
                )}
              >
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue transition-all duration-200 group-hover:bg-brand-blue group-hover:text-white group-hover:shadow-sm group-hover:shadow-brand-blue/25",
                    hasDescription ? "mt-0.5 size-9" : "size-8"
                  )}
                >
                  <Icon className="size-4" />
                </span>

                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand-blue">
                      {item.title}
                    </span>
                    {item.tag && (
                      <Badge
                        variant="secondary"
                        className="rounded-md px-1.5 py-0 text-[10px] font-semibold text-brand-violet dark:text-violet-300"
                      >
                        {item.tag}
                      </Badge>
                    )}
                  </span>
                  {item.description && (
                    <span className="text-xs leading-snug text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </span>

                <ArrowUpRight
                  className={cn(
                    "size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue group-hover:opacity-100",
                    hasDescription && "mt-1"
                  )}
                />
              </NavigationMenuLink>
            );
          })}
        </div>
      </div>

      {hasSpotlight && (
        <div
          data-surface="navy"
          className={cn(
            "relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-gradient-to-br from-brand-navy to-brand-navy-elevated p-4 text-left",
            isTwoColumns ? "col-span-4" : "col-span-5"
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-brand-violet/25 blur-2xl"
          />

          <div className="relative space-y-2.5">
            {group.spotlightBadge && (
              <span className="inline-flex items-center rounded-full border border-blue-400/25 bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                {group.spotlightBadge}
              </span>
            )}
            <h4 className="text-sm font-bold leading-snug tracking-tight text-white">
              {group.spotlightTitle}
            </h4>
            {group.spotlightDescription && (
              <p className="text-xs leading-relaxed text-slate-300">
                {group.spotlightDescription}
              </p>
            )}
          </div>

          <div className="relative mt-4 space-y-2.5 border-t border-white/10 pt-3">
            <Button
              type="button"
              size="sm"
              className="group/btn h-9 w-full justify-between rounded-lg bg-brand-blue px-3 text-xs font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-500 cursor-pointer"
              onClick={() =>
                openInquiryModal(group.spotlightTopic ?? "Web Development")
              }
            >
              <span>{group.spotlightCtaLabel}</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Button>

            {group.footerLabel && group.footerHref && (
              <NavigationMenuLink
                href={group.footerHref}
                closeOnClick
                className="group/link flex w-full items-center justify-between px-1 py-1 text-xs font-semibold text-blue-300 hover:bg-transparent hover:text-white"
              >
                <span>{group.footerLabel}</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </NavigationMenuLink>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
