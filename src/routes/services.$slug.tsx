import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Check, Phone } from "lucide-react";
import type { CSSProperties } from "react";

import { BankList } from "@/components/site/BankList";
import { Confirm } from "@/components/site/Confirm";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Section } from "@/components/site/PageHero";
import { ServiceVisual } from "@/components/site/ServiceVisual";
import { dict, headFor, langOfMatches, useT } from "@/content";
import { CONTACT, SERVICES, serviceBySlug } from "@/content/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceBySlug(params.slug);
    if (!service) throw notFound();
    return { key: service.key };
  },
  head: ({ matches, params }) => {
    const service = serviceBySlug(params.slug);
    const t = dict(langOfMatches(matches));
    if (!service)
      return { meta: [{ title: t.common.notFoundTitle }, { name: "robots", content: "noindex" }] };
    const copy = t.services[service.key];
    return headFor(`${copy.name} | SINAPI Company`, copy.summary);
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceNotFound() {
  const t = useT();
  return (
    <Section>
      <h1 className="text-5xl">{t.common.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.common.notFoundBody}</p>
      <Link to="/services" className="btn-tactile mt-8">
        {t.common.allServices}
      </Link>
    </Section>
  );
}

function ServiceError({ reset }: ErrorComponentProps) {
  const t = useT();
  return (
    <Section>
      <h1 className="text-4xl">{t.common.errorTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.common.errorBody}</p>
      <button type="button" className="btn-tactile mt-8" onClick={reset}>
        {t.common.retry}
      </button>
    </Section>
  );
}

function ServicePage() {
  const t = useT();
  const { slug } = Route.useParams();
  const service = serviceBySlug(slug);
  if (!service) return <ServiceNotFound />;
  const copy = t.services[service.key];
  const sp = t.servicePage;
  const others = SERVICES.filter((s) => s.key !== service.key);

  return (
    <div style={{ "--route": service.color } as CSSProperties}>
      {/* Hero: the service's own line runs under the title and into its object. */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-6">
          <p className="eyebrow enter flex items-center gap-3 text-muted-foreground">
            <span className="h-1 w-10 rounded-full bg-route" />
            {sp.eyebrow} {service.no}
          </p>
          <h1
            className="enter mt-4 text-[clamp(2rem,9.5vw,5.25rem)] lg:text-[clamp(2.75rem,6.5vw,5.25rem)]"
            style={{ "--d": "60ms" } as CSSProperties}
          >
            {copy.name}
          </h1>
          <p
            className="enter mt-5 text-2xl font-medium"
            style={{ "--d": "110ms" } as CSSProperties}
          >
            {copy.tagline}
          </p>
          <p
            className="enter mt-4 max-w-[56ch] text-lg text-muted-foreground"
            style={{ "--d": "160ms" } as CSSProperties}
          >
            {copy.body}
          </p>
          <div
            className="enter mt-8 flex flex-col gap-3 sm:flex-row"
            style={{ "--d": "210ms" } as CSSProperties}
          >
            <a href="#enquire" className="btn-tactile">
              {t.common.enquire}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={CONTACT.tel} className="btn-tactile btn-paper">
              <Phone className="size-4" aria-hidden="true" />
              {CONTACT.phone}
            </a>
          </div>
        </div>
        <ServiceVisual
          service={service}
          name={copy.name}
          labels={copy.object}
          eager
          className="enter pt-6 lg:col-span-6"
        />
      </section>

      <Section className="grid gap-12 border-t border-foreground/15 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-4xl">{sp.offersTitle}</h2>
          <ul className="mt-6 divide-y divide-foreground/10 border-y border-foreground/10">
            {copy.offers.map((o) => (
              <li
                key={o}
                className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 py-4 text-lg"
              >
                <span className="mt-0.5 flex size-7 items-center justify-center rounded-full bg-route text-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-3xl">{sp.audienceTitle}</h2>
          <div className="mt-6 space-y-3 text-lg text-muted-foreground">
            {copy.audience.length > 0 ? (
              copy.audience.map((a) => <p key={a}>{a}</p>)
            ) : (
              <Confirm block>{copy.confirm[0] ?? sp.audienceTitle}</Confirm>
            )}
          </div>
        </div>
      </Section>

      {service.key === "finance" && (
        <Section>
          <BankList />
        </Section>
      )}

      <Section>
        <h2 className="text-4xl">{sp.processTitle}</h2>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[1.125rem] hidden h-1.5 rounded-full bg-route md:block"
          />
          {sp.process.map((step, i) => (
            <li
              key={step.title}
              className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 md:block"
            >
              <span className="surface-paper relative flex size-10 items-center justify-center rounded-full font-mono text-sm font-semibold transition-transform duration-200 ease-out group-hover:scale-125 group-hover:bg-route">
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Confirm block>{sp.processNote}</Confirm>
        </div>
      </Section>

      <Section className="grid gap-8 lg:grid-cols-2">
        <div className="surface-paper card-live rounded-lg border-t-4 border-t-route p-6 sm:p-8">
          <h2 className="text-3xl">{sp.proofTitle}</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {copy.proof.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border-2 border-dashed border-foreground/30 p-6 sm:p-8">
          <h2 className="text-3xl">{sp.confirmTitle}</h2>
          <ul className="mt-5 space-y-3">
            {copy.confirm.map((c) => (
              <li key={c}>
                <Confirm block>{c}</Confirm>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="grid gap-10 lg:grid-cols-12">
        <div id="enquire" className="scroll-mt-28 lg:col-span-4">
          <h2 className="text-4xl">
            {sp.enquireTitle} {copy.name}
          </h2>
          <p className="mt-4 text-muted-foreground">{sp.enquireBody}</p>
        </div>
        <div className="lg:col-span-8">
          <EnquiryForm key={service.key} defaultService={service.key} />
        </div>
      </Section>

      <Section>
        <h2 className="eyebrow text-muted-foreground">{sp.others}</h2>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.key} style={{ "--route": s.color } as CSSProperties}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="flex min-h-14 items-center gap-3 border-t-4 border-route pt-3 font-display text-2xl tracking-tight transition-[padding] duration-150 ease-out hover:pl-2"
              >
                {t.services[s.key].name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
