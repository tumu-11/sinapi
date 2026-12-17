import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useState, type CSSProperties, type PointerEvent } from "react";

import logo from "@/assets/sinapi-logo.png.asset.json";
import { useT } from "@/content";
import { SERVICES, serviceByKey, type ServiceKey } from "@/content/site";
import { cn } from "@/lib/utils";

const W = 600;
const H = 560;

// Transit-map geometry: 45° bends only, every line docks on the SINAPI interchange (240–360 × 250–310).
const GEO: Record<ServiceKey, { d: string; x: number; y: number; side: "start" | "end"; stops: Array<[number, number]> }> = {
  travel: { d: "M90 84 V158 L200 268 H240", x: 90, y: 84, side: "start", stops: [[90, 158], [200, 268]] },
  logistics: { d: "M510 96 H440 L330 206 V250", x: 510, y: 96, side: "end", stops: [[440, 96], [330, 206]] },
  finance: { d: "M540 336 H506 L450 280 H360", x: 540, y: 336, side: "end", stops: [[450, 280]] },
  telecom: { d: "M440 500 H400 L300 400 V310", x: 440, y: 500, side: "end", stops: [[400, 500], [300, 400]] },
  recruitment: { d: "M96 400 V388 L192 292 H240", x: 96, y: 400, side: "start", stops: [[192, 292]] },
};

/**
 * The connected-routes signature: five tappable destinations converging on SINAPI.
 * Hover, focus or tap a destination to light its line and read about the service.
 * Nothing is hover-only: one destination is always selected and described.
 */
export function RouteMap() {
  const t = useT();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<ServiceKey>("travel");
  const meta = serviceByKey(active);
  const copy = t.services[active];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });
  const labelX = useTransform(sx, (v) => v * 1.8);
  const labelY = useTransform(sy, (v) => v * 1.8);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div className="surface-paper rounded-xl p-2 sm:p-3">
      <div className="flex items-center justify-between px-2 pb-2 pt-1 sm:px-3">
        <p className="eyebrow text-muted-foreground">{t.hero.mapHint}</p>
        <p className="eyebrow hidden text-muted-foreground sm:block" aria-hidden="true">
          05 / SINAPI
        </p>
      </div>

      <div
        role="group"
        aria-label={t.hero.mapLabel}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="surface-recessed relative overflow-hidden rounded-lg"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <motion.svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 size-full" style={{ x: sx, y: sy }}>
          <defs>
            <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="var(--foreground)" strokeOpacity="0.07" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#map-grid)" />
          {SERVICES.map((s, i) => {
            const g = GEO[s.key];
            const on = s.key === active;
            return (
              <g key={s.key} style={{ opacity: on ? 1 : 0.42, transition: "opacity 180ms ease-out" }}>
                <path
                  d={g.d}
                  pathLength={1}
                  fill="none"
                  stroke={s.color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="route-draw"
                  style={{ "--d": `${180 + i * 50}ms`, strokeWidth: on ? 9 : 6, transition: "stroke-width 180ms ease-out" } as CSSProperties}
                />
                {g.stops.map(([cx, cy]) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="var(--card)" stroke={s.color} strokeWidth="3" className="enter-fade" style={{ "--d": `${560 + i * 30}ms` } as CSSProperties} />
                ))}
              </g>
            );
          })}
        </motion.svg>

        {/* The interchange: every line ends at the SINAPI mark. */}
        <div
          className="surface-paper absolute left-1/2 top-1/2 flex w-[25%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full px-[2.5%] py-[1.5%]"
          title={t.hero.hub}
        >
          <img src={logo.url} alt="SINAPI Company" width={425} height={190} className="h-auto w-full" />
        </div>

        <motion.div className="absolute inset-0" style={{ x: labelX, y: labelY }}>
          {SERVICES.map((s, i) => {
            const g = GEO[s.key];
            const on = s.key === active;
            const position: CSSProperties =
              g.side === "start"
                ? { left: `calc(${(g.x / W) * 100}% - 20px)`, top: `${(g.y / H) * 100}%` }
                : { right: `calc(${100 - (g.x / W) * 100}% - 20px)`, top: `${(g.y / H) * 100}%` };
            return (
              <button
                key={s.key}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(s.key)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.key)}
                onFocus={() => setActive(s.key)}
                className={cn(
                  "enter-fade absolute flex min-h-11 -translate-y-1/2 items-center gap-2 rounded-full py-1 pl-2 pr-3 text-sm font-semibold transition-[transform,box-shadow,background-color] duration-150 ease-out sm:pr-4 sm:text-base",
                  on ? "bg-foreground text-background shadow-raised" : "btn-paper hover:-translate-y-[calc(50%+1px)]",
                )}
                style={{ ...position, "--d": `${520 + i * 40}ms` } as CSSProperties}
              >
                <span className="flex size-7 items-center justify-center rounded-full font-mono text-[0.7rem] text-foreground" style={{ backgroundColor: `color-mix(in oklab, ${s.color} 55%, white)` }}>
                  {s.no}
                </span>
                {t.services[s.key].short}
              </button>
            );
          })}
        </motion.div>
      </div>

      <div aria-live="polite" className="relative min-h-36 px-2 pb-2 pt-4 sm:px-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.16, ease: "easeOut" } }}
            exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeIn" } }}
          >
           <div style={{ "--route": meta.color } as CSSProperties}>
            <div className="flex items-center gap-3">
              <span className="h-1 w-8 rounded-full bg-route" />
              <p className="font-display text-2xl tracking-tight">{copy.name}</p>
            </div>
            <p className="mt-2 max-w-md text-muted-foreground">{copy.summary}</p>
            <Link to="/services/$slug" params={{ slug: meta.slug }} className="link-route mt-1">
              {t.common.viewService}
              <span className="sr-only">: {copy.name}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
           </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
