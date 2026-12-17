import type { CSSProperties, ReactNode } from "react";

import { SERVICES } from "@/content/site";

type Motif = "merge" | "branches" | "interchange" | "terminus";

/** The route motif, adapted to each page instead of repeating the homepage map. */
function RouteMotif({ motif }: { motif: Motif }) {
  const common = { fill: "none", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const delay = (i: number) => ({ "--d": `${120 + i * 50}ms` }) as CSSProperties;
  return (
    <svg viewBox="0 0 400 240" aria-hidden="true" className="h-auto w-full max-w-md">
      {motif === "merge" &&
        SERVICES.map((s, i) => (
          <path key={s.key} d={`M10 ${40 + i * 40} H${120 + i * 14} L${200 + i * 6} 120 H390`} pathLength={1} stroke={s.color} className="route-draw" style={delay(i)} {...common} />
        ))}
      {motif === "branches" && (
        <>
          {SERVICES.map((s, i) => (
            <path key={s.key} d={`M200 120 L${[60, 130, 200, 270, 340][i] ?? 200} ${i % 2 === 0 ? 40 : 200}`} pathLength={1} stroke={s.color} className="route-draw" style={delay(i)} {...common} />
          ))}
          {/* 13 unnamed stations: SINAPI states 13 branches; their locations are still to confirm. */}
          {Array.from({ length: 13 }, (_, i) => {
            const a = (i / 13) * Math.PI * 2;
            return <circle key={i} cx={(200 + Math.cos(a) * 150).toFixed(1)} cy={(120 + Math.sin(a) * 92).toFixed(1)} r="5" fill="var(--card)" stroke="var(--foreground)" strokeOpacity="0.5" strokeWidth="2" />;
          })}
          <circle cx="200" cy="120" r="14" fill="var(--primary)" />
        </>
      )}
      {motif === "interchange" &&
        SERVICES.map((s, i) => (
          <g key={s.key}>
            <path d={`M10 ${30 + i * 45} H${150 + i * 30} L${190 + i * 30} ${70 + i * 25} H390`} pathLength={1} stroke={s.color} className="route-draw" style={delay(i)} {...common} />
            <circle cx={150 + i * 30} cy={30 + i * 45} r="6" fill="var(--card)" stroke={s.color} strokeWidth="3" />
          </g>
        ))}
      {motif === "terminus" && (
        <>
          {SERVICES.map((s, i) => (
            <path key={s.key} d={`M10 ${60 + i * 30} H${200 - i * 10} L${260} 120 H330`} pathLength={1} stroke={s.color} className="route-draw" style={delay(i)} {...common} />
          ))}
          <circle cx="344" cy="120" r="18" fill="var(--card)" stroke="var(--primary)" strokeWidth="5" />
          <circle cx="344" cy="120" r="6" fill="var(--primary)" />
        </>
      )}
    </svg>
  );
}

export function PageHero({ eyebrow, title, lead, motif, children }: { eyebrow: string; title: string; lead: string; motif: Motif; children?: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-20 lg:pt-20">
      <div className="lg:col-span-7">
        <p className="eyebrow enter text-muted-foreground">{eyebrow}</p>
        <h1 className="enter mt-4 text-[clamp(2.5rem,6vw,4.75rem)]" style={{ "--d": "60ms" } as CSSProperties}>
          {title}
        </h1>
        <p className="enter mt-6 max-w-[58ch] text-lg text-muted-foreground" style={{ "--d": "120ms" } as CSSProperties}>
          {lead}
        </p>
        {children}
      </div>
      <div className="flex justify-center lg:col-span-5 lg:justify-end">
        <RouteMotif motif={motif} />
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 ${className}`}>{children}</section>;
}
