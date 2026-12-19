import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { PageHero, Section } from "@/components/site/PageHero";
import { pageHead, useT } from "@/content";
import { SERVICES } from "@/content/site";

export const Route = createFileRoute("/services/")({
  head: ({ matches }) => pageHead(matches, "services"),
  component: Services,
});

function Services() {
  const t = useT();
  return (
    <>
      <PageHero eyebrow={t.home.chaptersEyebrow} title={t.home.chaptersTitle} lead={t.home.chaptersIntro} motif="interchange" />
      <Section>
        {/* A line index, like a departures list: one row per service. */}
        <ul className="border-t-2 border-foreground">
          {SERVICES.map((s) => {
            const copy = t.services[s.key];
            return (
              <li key={s.key} style={{ "--route": s.color } as CSSProperties}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-foreground/15 py-6 transition-colors duration-150 hover:bg-card sm:gap-8 sm:px-4 lg:py-8"
                >
                  <span className="flex items-center gap-3">
                    <span className="h-10 w-1.5 rounded-full bg-route transition-[height] duration-200 ease-out group-hover:h-16" />
                    <span className="font-mono text-sm text-muted-foreground">{s.no}</span>
                  </span>
                  <span className="min-w-0 lg:grid lg:grid-cols-[9rem_1fr_1fr] lg:items-center lg:gap-8">
                    <span className="hidden overflow-hidden rounded-lg shadow-paper transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 lg:block">
                      <img src={s.art} alt="" width={1200} height={900} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                    </span>
                    <span className="block font-display text-[clamp(1.25rem,6.5vw,1.875rem)] tracking-tight [overflow-wrap:anywhere] sm:text-5xl">{copy.name}</span>
                    <span className="mt-2 block text-muted-foreground lg:mt-0">{copy.summary}</span>
                  </span>
                  <span className="btn-tactile btn-paper size-12 min-h-12 px-0 transition-transform duration-200 group-hover:rotate-45 group-hover:bg-route">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
