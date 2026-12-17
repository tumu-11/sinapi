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
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/15 py-6 transition-colors duration-150 hover:bg-card sm:gap-8 sm:px-4 lg:py-8"
                >
                  <span className="flex items-center gap-3">
                    <span className="h-10 w-1.5 rounded-full bg-route transition-[height] duration-200 ease-out group-hover:h-16" />
                    <span className="font-mono text-sm text-muted-foreground">{s.no}</span>
                  </span>
                  <span className="min-w-0 lg:grid lg:grid-cols-2 lg:items-baseline lg:gap-8">
                    <span className="block font-display text-3xl tracking-tight sm:text-5xl">{copy.name}</span>
                    <span className="mt-2 block text-muted-foreground lg:mt-0">{copy.summary}</span>
                  </span>
                  <span className="btn-tactile btn-paper size-12 min-h-12 px-0">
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
