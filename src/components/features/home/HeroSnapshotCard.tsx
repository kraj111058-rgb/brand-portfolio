import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

import nexvionEmblem from "@/assets/brand/nexvion-emblem.png";
import { OfficialTechLogo } from "@/components/features/home/TechStackSection";
import { SPRINGS } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RingKey = "inner" | "middle" | "outer";

interface OrbitTechItem {
  label: string;
  iconName: string;
  angleDeg: number;
}

const OUTER_ORBIT_TECH: OrbitTechItem[] = [
  { label: "React", iconName: "React", angleDeg: 0 },
  { label: "Google Ads", iconName: "Google Ads", angleDeg: 60 },
  { label: "Node.js", iconName: "Node.js", angleDeg: 120 },
  { label: "Flutter", iconName: "Flutter", angleDeg: 180 },
  { label: "AWS", iconName: "AWS", angleDeg: 240 },
  { label: "Gemini AI", iconName: "Gemini API", angleDeg: 300 },
];

const MIDDLE_ORBIT_TECH: OrbitTechItem[] = [
  { label: "Next.js", iconName: "Next.js", angleDeg: 45 },
  { label: "Meta Ads", iconName: "Meta Ads", angleDeg: 135 },
  { label: "Figma", iconName: "Figma", angleDeg: 225 },
  { label: "Python", iconName: "Python", angleDeg: 315 },
];

const INNER_ORBIT_TECH: OrbitTechItem[] = [
  { label: "SEO", iconName: "SEO", angleDeg: 0 },
  { label: "GA4", iconName: "GA4", angleDeg: 180 },
];

const ALL_ORBIT_ITEMS = [
  ...INNER_ORBIT_TECH,
  ...MIDDLE_ORBIT_TECH,
  ...OUTER_ORBIT_TECH,
];

const ORBIT_ACCENT_DOTS = [
  { angleDeg: 30, className: "size-1.5 sm:size-2 rounded-[2px] bg-brand-violet/80" },
  { angleDeg: 150, className: "size-1 sm:size-1.5 rounded-full bg-brand-blue/80" },
  { angleDeg: 270, className: "size-1.5 sm:size-2 rounded-[2px] bg-sky-400/85" },
];

const OUTER_SPEED_RAD_PER_MS = (Math.PI * 2) / 42000;
const MIDDLE_SPEED_RAD_PER_MS = -(Math.PI * 2) / 32000;
const INNER_SPEED_RAD_PER_MS = (Math.PI * 2) / 24000;

function getCircleDotPosition(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${(50 + 50 * Math.cos(rad)).toFixed(2)}%`,
    top: `${(50 + 50 * Math.sin(rad)).toFixed(2)}%`,
  };
}

interface OrbitingTechPillProps {
  item: OrbitTechItem;
  ring: RingKey;
  radiusPx: number;
  orbitAngle: MotionValue<number>;
  activePill: string | null;
  onHoverPill: (label: string | null, ring: RingKey | null) => void;
  onSelectPill: (label: string, ring: RingKey) => void;
  prefersReducedMotion: boolean | null;
  compact?: boolean;
}

function OrbitingTechPill({
  item,
  ring,
  radiusPx,
  orbitAngle,
  activePill,
  onHoverPill,
  onSelectPill,
  prefersReducedMotion,
  compact = false,
}: OrbitingTechPillProps) {
  const baseRad = (item.angleDeg * Math.PI) / 180;
  const x = useTransform(
    orbitAngle,
    (theta) => Math.cos(baseRad + theta) * radiusPx
  );
  const y = useTransform(
    orbitAngle,
    (theta) => Math.sin(baseRad + theta) * radiusPx
  );

  const isHighlighted = activePill === item.label;
  const isDimmed = activePill !== null && !isHighlighted;

  return (
    <motion.div
      style={{ x, y }}
      className={cn(
        "pointer-events-none absolute top-1/2 left-1/2 will-change-transform",
        isHighlighted ? "z-50" : "z-30"
      )}
    >
      <div className="pointer-events-auto -translate-x-1/2 -translate-y-1/2">
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={item.label}
          onMouseEnter={() => onHoverPill(item.label, ring)}
          onMouseLeave={() => onHoverPill(null, null)}
          onFocus={() => onHoverPill(item.label, ring)}
          onBlur={() => onHoverPill(null, null)}
          onClick={() => onSelectPill(item.label, ring)}
          animate={
            prefersReducedMotion
              ? { opacity: isDimmed ? 0.6 : 1 }
              : {
                  scale: isHighlighted ? 1.12 : isDimmed ? 0.96 : 1,
                  y: isHighlighted ? -3 : 0,
                  opacity: isDimmed ? 0.6 : 1,
                }
          }
          transition={SPRINGS.tactile}
          className={cn(
            "cursor-pointer inline-flex items-center justify-center rounded-full border backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
            // On mobile (< sm): crisp circular icon badges prevent overlap; on sm+: full icon + label pills
            compact
              ? "size-7 p-1 min-[375px]:size-8 min-[480px]:size-10 min-[480px]:p-1.5 sm:size-auto sm:gap-1.5 sm:px-2.5 sm:py-1"
              : "size-8 p-1 min-[375px]:size-9 min-[480px]:size-11 min-[480px]:p-1.5 sm:size-auto sm:gap-2 sm:px-3 sm:py-1.5 xl:px-3.5",
            isHighlighted
              ? "border-brand-blue/65 bg-card shadow-[0_14px_30px_-6px_rgba(37,99,235,0.32)] ring-2 ring-brand-blue/20 dark:border-blue-400/70 dark:bg-brand-navy-elevated dark:shadow-[0_16px_34px_-6px_rgba(59,130,246,0.35)] dark:ring-blue-400/20"
              : "border-border/85 bg-card/95 shadow-[0_8px_22px_-6px_rgba(9,17,36,0.14)] dark:border-white/15 dark:bg-brand-navy-elevated/95 dark:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.6)]"
          )}
        >
          <OfficialTechLogo
            name={item.iconName}
            className={cn(
              "shrink-0 transition-transform duration-200",
              compact
                ? "size-4 min-[375px]:size-5 min-[480px]:size-6 sm:size-4 xl:size-[18px]"
                : "size-5 min-[375px]:size-6 min-[480px]:size-7 sm:size-[18px] xl:size-5"
            )}
          />
          <span
            className={cn(
              "hidden whitespace-nowrap font-semibold tracking-tight transition-colors duration-200 sm:inline",
              isHighlighted
                ? "text-brand-blue dark:text-blue-300"
                : "text-foreground",
              compact ? "sm:text-[10px] xl:text-[11px]" : "sm:text-[11px] xl:text-xs"
            )}
          >
            {item.label}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function HeroSnapshotCard() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const stageHoveredRef = useRef(false);
  const speedScaleRef = useRef(1);

  const [stageSize, setStageSize] = useState(428);
  const [hoveredPill, setHoveredPill] = useState<string | null>(null);
  const [tappedPill, setTappedPill] = useState<string>("React");
  const [hoveredRing, setHoveredRing] = useState<RingKey | null>(null);
  const pillHoveredRef = useRef(false);

  const outerAngle = useMotionValue(0);
  const middleAngle = useMotionValue(0);
  const innerAngle = useMotionValue(0);

  const outerDeg = useTransform(outerAngle, (r) => (r * 180) / Math.PI);
  const middleDeg = useTransform(middleAngle, (r) => (r * 180) / Math.PI);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) setStageSize(width);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const dt = Math.min(delta, 80);

    const targetSpeed = pillHoveredRef.current
      ? 0
      : stageHoveredRef.current
        ? 0.25
        : 1;
    const damping = 1 - Math.exp(-dt * 0.012);
    speedScaleRef.current += (targetSpeed - speedScaleRef.current) * damping;

    if (speedScaleRef.current < 0.002 && targetSpeed === 0) {
      speedScaleRef.current = 0;
      return;
    }

    const effDt = dt * speedScaleRef.current;
    outerAngle.set(outerAngle.get() + effDt * OUTER_SPEED_RAD_PER_MS);
    middleAngle.set(middleAngle.get() + effDt * MIDDLE_SPEED_RAD_PER_MS);
    innerAngle.set(innerAngle.get() + effDt * INNER_SPEED_RAD_PER_MS);
  });

  const handleHoverPill = (label: string | null, ring: RingKey | null) => {
    pillHoveredRef.current = label !== null;
    setHoveredPill(label);
    setHoveredRing(ring);
    if (label) setTappedPill(label);
  };

  const handleSelectPill = (label: string, ring: RingKey) => {
    setTappedPill(label);
    setHoveredRing(ring);
  };

  // Exact proportional spacing at every breakpoint:
  // Center N radius = 10% -> Ring 1 = 23.3% (gap 13.3%) -> Ring 2 = 36.6% (gap 13.3%) -> Ring 3 = 50% (gap 13.4%)
  const outerRadius = stageSize * 0.5;
  const middleRadius = stageSize * 0.366;
  const innerRadius = stageSize * 0.233;

  const mobileActiveItem =
    ALL_ORBIT_ITEMS.find((i) => i.label === (hoveredPill ?? tappedPill)) ??
    ALL_ORBIT_ITEMS[0];

  return (
    <div className="mx-auto flex w-full flex-col items-center justify-center py-4 sm:px-6 sm:py-8 lg:px-4 xl:px-6">
      <div
        ref={stageRef}
        onMouseEnter={() => {
          stageHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          stageHoveredRef.current = false;
          handleHoverPill(null, null);
        }}
        aria-label="Technologies and digital marketing platforms powering Nexvion"
        className="relative flex size-[244px] shrink-0 items-center justify-center min-[375px]:size-[292px] min-[480px]:size-[356px] sm:size-[400px] lg:size-[332px] xl:size-[428px] 2xl:size-[468px]"
      >
        {/* Subtle Ambient Radial Glow Behind Core */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[26%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12),rgba(124,58,237,0.09)_54%,transparent_76%)] blur-xl dark:bg-[radial-gradient(circle,rgba(59,130,246,0.2),rgba(139,92,246,0.14)_54%,transparent_76%)]"
        />

        {/* Ring 3 — Outer Track (r = 50%, inset-0) */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { rotate: outerDeg }}
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border border-dashed transition-colors duration-300",
            hoveredRing === "outer"
              ? "border-brand-blue/65 dark:border-blue-400/65"
              : "border-brand-blue/30 dark:border-blue-400/25"
          )}
        >
          {ORBIT_ACCENT_DOTS.map((dot) => (
            <span
              key={dot.angleDeg}
              style={getCircleDotPosition(dot.angleDeg)}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2",
                dot.className
              )}
            />
          ))}
        </motion.div>

        {/* Ring 2 — Middle Track (r = 36.6%, inset-[13.4%]) */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { rotate: middleDeg }}
          className={cn(
            "pointer-events-none absolute inset-[13.4%] rounded-full border border-dashed transition-colors duration-300",
            hoveredRing === "middle"
              ? "border-brand-violet/65 dark:border-violet-400/65"
              : "border-brand-violet/30 dark:border-violet-400/25"
          )}
        />

        {/* Ring 1 — Innermost Track (r = 23.3%, inset-[26.7%]) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-[26.7%] rounded-full border transition-colors duration-300",
            hoveredRing === "inner"
              ? "border-brand-blue/65 dark:border-blue-400/65"
              : "border-brand-blue/25 dark:border-blue-400/25"
          )}
        />

        {/* Ring 3 — 6 Outer Nodes */}
        {OUTER_ORBIT_TECH.map((item) => (
          <OrbitingTechPill
            key={item.label}
            item={item}
            ring="outer"
            radiusPx={outerRadius}
            orbitAngle={outerAngle}
            activePill={hoveredPill}
            onHoverPill={handleHoverPill}
            onSelectPill={handleSelectPill}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}

        {/* Ring 2 — 4 Middle Nodes */}
        {MIDDLE_ORBIT_TECH.map((item) => (
          <OrbitingTechPill
            key={item.label}
            item={item}
            ring="middle"
            radiusPx={middleRadius}
            orbitAngle={middleAngle}
            activePill={hoveredPill}
            onHoverPill={handleHoverPill}
            onSelectPill={handleSelectPill}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}

        {/* Ring 1 — 2 Inner Nodes */}
        {INNER_ORBIT_TECH.map((item) => (
          <OrbitingTechPill
            key={item.label}
            item={item}
            ring="inner"
            radiusPx={innerRadius}
            orbitAngle={innerAngle}
            activePill={hoveredPill}
            onHoverPill={handleHoverPill}
            onSelectPill={handleSelectPill}
            prefersReducedMotion={prefersReducedMotion}
            compact
          />
        ))}

        {/* Center Nexvion Core (Always exact 20% diameter = 10% radius across all devices) */}
        <div className="relative z-20 flex size-[20%] items-center justify-center">
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.24, 1.32], opacity: [0.35, 0.1, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border border-brand-blue/35"
            />
          )}

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex size-full items-center justify-center rounded-full border border-brand-blue/25 bg-card p-[10%] shadow-[0_12px_34px_-8px_rgba(37,99,235,0.22)] dark:border-blue-400/25 dark:bg-brand-navy-elevated dark:shadow-[0_14px_36px_-8px_rgba(0,0,0,0.65)]"
          >
            <img
              src={nexvionEmblem}
              alt="Nexvion Technologies Stack"
              width={256}
              height={256}
              className="size-full object-contain"
            />
          </motion.div>
        </div>
      </div>

      {/* Compact Active Label Readout on Mobile (< sm) where Orbiting Nodes show Clean Icons */}
      <div className="mt-6 flex items-center justify-center sm:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/95 px-3.5 py-1.5 shadow-xs dark:border-white/15 dark:bg-brand-navy-elevated/95">
          <AnimatePresence mode="wait">
            <motion.span
              key={mobileActiveItem.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-foreground"
            >
              <OfficialTechLogo name={mobileActiveItem.iconName} className="size-4.5 shrink-0" />
              <span>{mobileActiveItem.label}</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
