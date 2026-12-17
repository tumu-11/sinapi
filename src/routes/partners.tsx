import { createFileRoute } from "@tanstack/react-router";

import { Confirm } from "@/components/site/Confirm";
import { PageHero, Section } from "@/components/site/PageHero";
import { pageHead, useT } from "@/content";
import { PARTNER_NAMES } from "@/content/site";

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
      <Section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="eyebrow text-muted-foreground">{p.listTitle}</h2>
          {/* Names as engraved plates: text only, no third-party logos. */}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {PARTNER_NAMES.map((name, i) => (
              <li key={name} className="surface-paper relative flex min-h-20 items-center rounded-md px-6" style={{ transform: `rotate(${i % 2 === 0 ? -0.4 : 0.5}deg)` }}>
                <span aria-hidden="true" className="absolute left-2 top-2 size-1.5 rounded-full bg-foreground/30" />
                <span aria-hidden="true" className="absolute right-2 top-2 size-1.5 rounded-full bg-foreground/30" />
                <span className="font-display text-2xl tracking-tight">{name}</span>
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
