import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Confirm } from "@/components/site/Confirm";
import { ContactDetails } from "@/components/site/ContactDetails";
import { PageHero, Section } from "@/components/site/PageHero";
import { pageHead, useT } from "@/content";

export const Route = createFileRoute("/network")({
  head: ({ matches }) => pageHead(matches, "network"),
  component: Network,
});

function Network() {
  const t = useT();
  const n = t.network;
  return (
    <>
      <PageHero eyebrow={n.eyebrow} title={n.title} lead={n.lead} motif="branches" />
      <Section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl">{n.headOffice}</h2>
          <div className="mt-6">
            <ContactDetails />
          </div>
          <div className="mt-4">
            <Confirm block>{n.country}</Confirm>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-4xl">{n.branchesTitle}</h2>
          {/* 13 branches are stated by SINAPI; none is named here until the list is supplied. */}
          <ol
            className="surface-recessed mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg sm:grid-cols-3"
            aria-hidden="true"
          >
            {Array.from({ length: 13 }, (_, i) => (
              <li
                key={i}
                className="flex h-14 items-center gap-3 px-4 font-mono text-sm text-muted-foreground"
              >
                <span className="size-2.5 rounded-full border-2 border-foreground/40" />
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 border-t border-dashed border-foreground/30"
                />
              </li>
            ))}
          </ol>
          <div className="mt-4 space-y-3">
            <Confirm block>{n.branches}</Confirm>
            <Confirm block>{n.servicesPerBranch}</Confirm>
          </div>
          <Link to="/partners" className="link-route mt-8">
            {n.partnersLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
