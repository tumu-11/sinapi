import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ContactDetails } from "@/components/site/ContactDetails";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero, Section } from "@/components/site/PageHero";
import { pageHead, useT } from "@/content";
import { isServiceKey } from "@/content/site";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().optional() }),
  head: ({ matches }) => pageHead(matches, "contact"),
  component: Contact,
});

function Contact() {
  const t = useT();
  const { service } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} motif="terminus" />
      <Section className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <EnquiryForm defaultService={isServiceKey(service) ? service : "general"} />
        </div>
        <div className="lg:col-span-4">
          <h2 className="text-3xl">{t.contact.direct}</h2>
          <div className="mt-6">
            <ContactDetails />
          </div>
        </div>
      </Section>
    </>
  );
}
