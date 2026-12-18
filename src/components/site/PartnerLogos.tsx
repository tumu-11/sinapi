import type { CSSProperties } from "react";

import { PARTNERS, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

import { Tilt } from "./Tilt";

/** The six travel partners, with the logos shown on SINAPI's current website. */
export function PartnerLogos({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <ul className={cn("grid gap-4", compact ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 lg:grid-cols-3", className)}>
      {PARTNERS.map((p, i) => (
        <li key={p.name} className={compact ? "reveal" : "enter"} style={{ "--d": `${200 + i * 70}ms`, "--route": SERVICES[i % SERVICES.length]?.color ?? "var(--primary)" } as CSSProperties}>
          <Tilt className="card-glow group relative flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 bg-plate shadow-paper">
            <span className={cn("flex flex-1 items-center justify-center px-4", compact ? "h-24 py-4" : "h-28 py-5 sm:h-36")}>
              <img
                src={p.logo}
                alt={p.name}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-110"
              />
            </span>
            <span aria-hidden="true" className="h-1.5 origin-left scale-x-30 bg-route transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </Tilt>
        </li>
      ))}
    </ul>
  );
}
