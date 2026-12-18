import { useEffect } from "react";

import logo from "@/assets/sinapi-logo.png.asset.json";
import { SERVICES } from "@/content/site";

/** Inline, before first paint: run the intro on every full page load, never with reduced motion. */
export const PRELOADER_SCRIPT = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-pre','run')}else{d.setAttribute('data-pre','skip')}}catch(e){}})()`;

// Five lines enter from the edges and meet at the centre (viewBox 100×100, sliced to fill).
const LINES = [
  "M-10 22 H24 L44 42 V50 H50",
  "M110 14 H78 L56 36 V50 H50",
  "M110 58 H74 L66 50 H50",
  "M82 110 V78 L58 54 H50",
  "M-10 80 H22 L46 56 V50 H50",
] as const;

/**
 * Pure CSS timeline (see styles.css), three seconds in all: routes converge (0–1.8s), the mark settles (1s),
 * a line fills under it (1.1–2.35s), the surface opens (2.57–3s). The page underneath is fully rendered throughout.
 */
export function Preloader() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-pre") !== "run") return;
    const finish = () => root.setAttribute("data-pre", "done");
    const timer = window.setTimeout(finish, 3040);
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-top" />
      <div className="preloader-bottom" />
      <div className="preloader-stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
          {SERVICES.map((s, i) => (
            <path
              key={s.key}
              d={LINES[i]}
              pathLength={1}
              fill="none"
              stroke={s.color}
              strokeWidth="0.6"
              strokeLinejoin="round"
              className="preloader-line"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="preloader-mark rounded-full bg-card px-7 py-4 shadow-paper">
            <img src={logo.url} alt="" width={425} height={190} className="h-14 w-auto sm:h-16" />
          </div>
          <div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-deep-foreground/20">
            <div className="preloader-bar bg-rainbow size-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
