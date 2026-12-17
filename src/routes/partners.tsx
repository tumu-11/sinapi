import { createFileRoute } from "@tanstack/react-router";
import { Plane } from "lucide-react";
import type { CSSProperties } from "react";

import wing from "@/assets/art-wing.jpg.asset.json";
import { Confirm } from "@/components/site/Confirm";
import { PageHero, Section } from "@/components/site/PageHero";
import { Tilt } from "@/components/site/Tilt";
import { pageHead, useT } from "@/content";
import { PARTNER_NAMES, SERVICES } from "@/content/site";

export const Route = createFileRoute("/partners")({
  head: ({ matches }) => pageHead(matches, "partners"),
  component: Partners,
});

function Partners() {
  const t = useT();
  const p = t.partners;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} motif="interchange" />

      {/* Illustrative picture, not a partner's aircraft: no livery or logo is shown. */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <figure className="enter group relative overflow-hidden rounded-2xl shadow-paper" style={{ "--d": "180ms" } as CSSProperties}>
          <img src={wing.url} alt="" width={1600} height={900} decoding="async" className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 sm:aspect-[21/8]" />
          <span aria-hidden="true" className="bg-rainbow absolute inset-x-0 bottom-0 h-2" />
        </figure>
      </div>

      <Section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="eyebrow text-muted-foreground">{p.listTitle}</h2>
          {/* Names as live plates: text only, no third-party logos. */}
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {PARTNER_NAMES.map((name, i) => (
              <li key={name} className="enter" style={{ "--d": `${200 + i * 70}ms`, "--route": SERVICES[i % SERVICES.length]?.color ?? "var(--primary)" } as CSSProperties}>
                <Tilt className="surface-paper card-glow sheen group flex min-h-32 flex-col justify-between rounded-xl p-5">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-route transition-[width] duration-300 ease-out group-hover:w-3" />
                  <span className="flex items-center justify-between pl-3">
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden="true" className="relative block h-5 w-24">
                      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-route/40" />
                      <Plane className="fly absolute left-0 top-0 size-5 text-route" />
                    </span>
                  </span>
                  <span className="pl-3 font-display text-3xl tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">{name}</span>
                </Tilt>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">{p.note}</p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-3xl">{t.servicePage.confirmTitle}</h2>
          <ul className="mt-5 space-y-3">
            {p.confirm.map((c) => (
              <li key={c}>
                <Confirm block>{c}</Confirm>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
