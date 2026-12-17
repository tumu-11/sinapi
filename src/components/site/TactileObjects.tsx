import type { CSSProperties } from "react";

import type { ServiceKey } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Five physical objects, one per service. They are visual metaphors built in CSS:
 * SINAPI does not issue these documents, and none of them shows real data.
 */
interface ObjectProps {
  labels: string[];
  className?: string;
}

const at = (labels: string[], i: number) => labels[i] ?? "";
const tiny = "font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground";
const barcode: CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(90deg, var(--foreground) 0 2px, transparent 2px 5px, var(--foreground) 5px 6px, transparent 6px 10px, var(--foreground) 10px 13px, transparent 13px 15px)",
};

function BoardingPass({ labels, className }: ObjectProps) {
  return (
    <div className={cn("surface-paper relative flex w-full max-w-sm rounded-lg", className)}>
      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className={tiny}>{at(labels, 0)}</p>
          <span className="h-1.5 w-10 rounded-full bg-route" />
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 sm:gap-3">
          <div>
            <p className={tiny}>{at(labels, 1)}</p>
            <p className="font-display text-2xl leading-tight">{at(labels, 3)}</p>
          </div>
          <svg viewBox="0 0 48 12" className="mb-2 w-10" aria-hidden="true">
            <path d="M0 6 H40 M34 1 L41 6 L34 11" fill="none" stroke="var(--route)" strokeWidth="2" />
          </svg>
          <div>
            <p className={tiny}>{at(labels, 2)}</p>
            <p className="font-display text-xl leading-tight">{at(labels, 4)}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-dashed border-foreground/25 pt-3">
          <div>
            <p className={tiny}>{at(labels, 5)}</p>
            <p className="text-sm font-semibold">{at(labels, 6)}</p>
          </div>
          <div>
            <p className={tiny}>{at(labels, 7)}</p>
            <p className="text-sm font-semibold">{at(labels, 8)}</p>
          </div>
        </div>
      </div>
      <div className="relative flex w-14 shrink-0 flex-col sm:w-20 items-center justify-between border-l-2 border-dashed border-foreground/25 p-3">
        <span className="absolute -left-2.5 -top-2.5 size-5 rounded-full bg-background shadow-recessed" />
        <span className="absolute -bottom-2.5 -left-2.5 size-5 rounded-full bg-background shadow-recessed" />
        <p className="font-mono text-[0.62rem] tracking-[0.14em] [writing-mode:vertical-rl]">SINAPI · T&T</p>
        <div className="h-10 w-full opacity-80" style={barcode} />
      </div>
    </div>
  );
}

function ShipmentTag({ labels, className }: ObjectProps) {
  return (
    <div className={cn("relative w-full max-w-xs", className)}>
      <svg viewBox="0 0 120 60" className="absolute -top-9 left-1/2 w-28 -translate-x-1/2" aria-hidden="true">
        <path d="M10 2 C30 40, 50 30, 60 56 C70 30, 96 44, 112 4" fill="none" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1.6" />
      </svg>
      <div
        className="relative bg-kraft p-5 pt-12 shadow-paper"
        style={{ clipPath: "polygon(22% 0, 78% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)", backgroundImage: "var(--grain)" }}
      >
        <span className="absolute left-1/2 top-4 size-5 -translate-x-1/2 rounded-full bg-background shadow-recessed" />
        <div className="flex items-center justify-between border-b-2 border-foreground/70 pb-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">{at(labels, 0)}</p>
          <span className="h-3 w-8 bg-route" />
        </div>
        <dl className="mt-3 space-y-2 text-sm">
          {[0, 1, 2].map((r) => (
            <div key={r} className="grid grid-cols-[5rem_1fr] gap-2 border-b border-foreground/25 pb-2">
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-foreground/70">{at(labels, 1 + r * 2)}</dt>
              <dd className="font-semibold leading-tight">{at(labels, 2 + r * 2)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="-rotate-3 border-2 border-foreground/70 px-2 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
            {at(labels, 7)}
          </p>
          <div className="h-8 w-24 opacity-80" style={barcode} />
        </div>
      </div>
    </div>
  );
}

function LedgerCard({ labels, className }: ObjectProps) {
  const ruled: CSSProperties = {
    backgroundImage:
      "var(--grain), repeating-linear-gradient(180deg, transparent 0 31px, color-mix(in oklab, var(--route) 45%, transparent) 31px 32px)",
  };
  return (
    <div className={cn("surface-paper relative w-full max-w-sm rounded-md", className)}>
      <div className="flex items-center justify-between border-b-2 border-route px-5 py-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">{at(labels, 0)}</p>
        <p className={tiny}>SINAPI</p>
      </div>
      <div className="relative grid grid-cols-[1fr_4rem] px-5" style={ruled}>
        <div className="border-r border-destructive/40">
          {[1, 2, 3, 4, 5].map((i) => (
            <p key={i} className="flex h-8 items-center text-sm font-medium">
              {at(labels, i)}
            </p>
          ))}
        </div>
        <div>
          {[1, 2, 3, 4, 5].map((i) => (
            <p key={i} className="flex h-8 items-center justify-end font-mono text-sm text-success">
              ✓
            </p>
          ))}
        </div>
        <span className="absolute bottom-3 right-12 flex size-20 -rotate-12 items-center justify-center rounded-full border-2 border-route text-center font-mono text-[0.58rem] font-semibold uppercase leading-tight tracking-wider opacity-80">
          {at(labels, 6)}
        </span>
      </div>
      <div className="h-4" />
    </div>
  );
}

function RechargeCard({ labels, className }: ObjectProps) {
  return (
    <div className={cn("surface-paper relative w-full max-w-xs overflow-hidden rounded-xl", className)}>
      <div className="flex items-center justify-between bg-route px-5 py-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">{at(labels, 0)}</p>
        <span className="rounded-full bg-foreground px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-background">
          {at(labels, 1)}
        </span>
      </div>
      <div className="p-5">
        <p className="font-display text-3xl leading-none">{at(labels, 2)}</p>
        <div
          className="mt-4 flex h-12 items-center justify-center rounded-sm bg-silver shadow-recessed"
          style={{ backgroundImage: "var(--grain), repeating-linear-gradient(115deg, transparent 0 6px, oklch(1 0 0 / 0.25) 6px 7px)" }}
        >
          <p className={tiny}>{at(labels, 3)}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-semibold">{at(labels, 4)}</p>
          <div className="flex gap-1" aria-hidden="true">
            {[10, 16, 22, 28].map((h) => (
              <span key={h} className="w-1.5 rounded-sm bg-route" style={{ height: h }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CandidateFile({ labels, className }: ObjectProps) {
  return (
    <div className={cn("relative w-full max-w-sm pt-6", className)}>
      <div className="absolute left-0 top-0 h-8 w-32 rounded-t-md bg-manila shadow-paper" style={{ backgroundImage: "var(--grain)" }}>
        <p className="px-3 pt-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em]">{at(labels, 0)}</p>
      </div>
      <div className="relative rounded-md rounded-tl-none bg-manila p-4 shadow-paper" style={{ backgroundImage: "var(--grain)" }}>
        <div className="surface-paper relative -mt-1 rotate-1 rounded-sm p-4">
          <svg viewBox="0 0 16 40" className="absolute -top-3 right-6 w-4" aria-hidden="true">
            <path d="M4 36 V8 a4 4 0 0 1 8 0 V30 a2.5 2.5 0 0 1 -5 0 V12" fill="none" stroke="var(--foreground)" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <p className="font-display text-xl leading-tight">{at(labels, 1)}</p>
          <div className="mt-3 space-y-3">
            {[2, 3, 4].map((i) => (
              <div key={i}>
                <p className={tiny}>{at(labels, i)}</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-muted" />
                <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-muted" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 inline-block -rotate-2 border-2 border-route px-2 py-0.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
          {at(labels, 5)}
        </p>
      </div>
    </div>
  );
}

const OBJECTS: Record<ServiceKey, (props: ObjectProps) => React.ReactNode> = {
  travel: BoardingPass,
  logistics: ShipmentTag,
  finance: LedgerCard,
  telecom: RechargeCard,
  recruitment: CandidateFile,
};

export function TactileObject({ service, labels, className }: { service: ServiceKey; labels: string[]; className?: string }) {
  const Comp = OBJECTS[service];
  return (
    <div aria-hidden="true" className={cn("transition-transform duration-200 ease-out hover:-translate-y-1 hover:rotate-0", className)}>
      <Comp labels={labels} />
    </div>
  );
}

/** A small photographic print: SINAPI's own photos are low resolution, so they are shown as prints. */
export function PhotoPrint({ src, alt, className, eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <figure className={cn("surface-paper w-52 rounded-sm p-2 pb-6 transition-transform duration-200 ease-out hover:rotate-0 hover:scale-[1.03]", className)}>
      <img src={src} alt={alt} width={350} height={242} loading={eager ? "eager" : "lazy"} decoding="async" className="aspect-[350/242] w-full object-cover" />
    </figure>
  );
}
