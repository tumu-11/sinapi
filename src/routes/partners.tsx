import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import wing from "@/assets/art-wing.jpg.asset.json";
import { BankList } from "@/components/site/BankList";
import { Confirm } from "@/components/site/Confirm";
import { PageHero, Section } from "@/components/site/PageHero";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { pageHead, useT } from "@/content";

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
        <div className="lg:col-span-8">
          <h2 className="text-4xl">{p.listTitle}</h2>
          <PartnerLogos className="mt-8" />
          <p className="mt-6 text-muted-foreground">{p.note}</p>
        </div>
        <div className="lg:col-span-4">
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

      <Section>
        <BankList />
      </Section>
    </>
  );
}
