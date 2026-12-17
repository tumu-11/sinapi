import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import aboutCall from "@/assets/photo-about-call.jpg.asset.json";
import aboutCards from "@/assets/photo-about-cards.jpg.asset.json";
import aboutDesk from "@/assets/photo-about-desk.jpg.asset.json";
import { Confirm } from "@/components/site/Confirm";
import { FactsBoard } from "@/components/site/FactsBoard";
import { PageHero, Section } from "@/components/site/PageHero";
import { PhotoPrint } from "@/components/site/TactileObjects";
import { pageHead, useT } from "@/content";

export const Route = createFileRoute("/about")({
  head: ({ matches }) => pageHead(matches, "about"),
  component: About,
});

function About() {
  const t = useT();
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} motif="merge" />

      <Section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-4xl">{a.overviewTitle}</h2>
          {a.overview.map((p) => (
            <p key={p} className="mt-5 max-w-[62ch] text-lg text-muted-foreground">
              {p}
            </p>
          ))}
          <h2 className="mt-12 text-4xl">{a.positioningTitle}</h2>
          <p className="mt-5 max-w-[62ch] text-lg text-muted-foreground">{a.positioning}</p>
          <Link to="/services" className="link-route mt-6">
            {t.common.explore}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative hidden min-h-96 lg:col-span-5 lg:block">
          <PhotoPrint src={aboutDesk.url} alt="SINAPI" eager className="absolute left-4 top-0 w-60 -rotate-3" />
          <PhotoPrint src={aboutCall.url} alt="SINAPI" eager className="absolute right-0 top-28 w-48 rotate-3" />
          <PhotoPrint src={aboutCards.url} alt="SINAPI" eager className="absolute bottom-0 left-16 w-44 -rotate-1" />
        </div>
      </Section>

      <Section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl">{a.factsTitle}</h2>
          <div className="mt-6">
            <FactsBoard />
          </div>
        </div>
        <div className="space-y-10 lg:col-span-6 lg:col-start-7">
          <div>
            <h2 className="text-3xl">{a.historyTitle}</h2>
            <div className="mt-4">
              <Confirm block>{a.history}</Confirm>
            </div>
          </div>
          <div>
            <h2 className="text-3xl">{a.missionTitle}</h2>
            <div className="mt-4">
              <Confirm block>{a.mission}</Confirm>
            </div>
          </div>
          <div>
            <h2 className="text-3xl">{a.otherTitle}</h2>
            <div className="mt-4 space-y-3">
              <Confirm block>{a.other}</Confirm>
              <Confirm block>{a.hours}</Confirm>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
