import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Phone } from "lucide-react";
import { motion } from "motion/react";
import type { CSSProperties } from "react";

import aboutDesk from "@/assets/photo-about-desk.jpg.asset.json";
import counter from "@/assets/photo-counter.jpg.asset.json";
import { FactsBoard } from "@/components/site/FactsBoard";
import { ContactDetails } from "@/components/site/ContactDetails";
import { Magnetic } from "@/components/site/Magnetic";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { RouteMap } from "@/components/site/RouteMap";
import { ServiceVisual } from "@/components/site/ServiceVisual";
import { PhotoPrint } from "@/components/site/TactileObjects";
import { pageHead, useT } from "@/content";
import { CONTACT, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

// No og:image here: hosting supplies the social preview for the home page.
export const Route = createFileRoute("/")({
  head: ({ matches }) => pageHead(matches, "home"),
  component: Home,
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// One colour per reason, taken from the route palette.
const WHY_COLORS = ["var(--route-travel)", "var(--route-logistics)", "var(--route-telecom)", "var(--route-recruitment)"] as const;

function Home() {
  const t = useT();
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative isolate mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-5">
          <p className="eyebrow enter text-muted-foreground">{t.hero.eyebrow}</p>
          <h1 className="enter mt-5 text-[clamp(2.75rem,6.4vw,5.25rem)]" style={d(40)}>
            {t.hero.title}
          </h1>
          <p className="enter mt-6 max-w-[46ch] text-lg text-muted-foreground" style={d(110)}>
            {t.hero.sub}
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(180)}>
            <Magnetic>
              <Link to="/contact" className="btn-tactile w-full sm:w-auto">
                {t.hero.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Link to="/services" className="btn-tactile btn-paper">
              {t.hero.secondary}
            </Link>
          </div>
          <a href={CONTACT.tel} className="enter-fade mt-6 inline-flex min-h-11 items-center gap-2 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" style={d(260)}>
            <Phone className="size-4" aria-hidden="true" />
            {CONTACT.phone}
          </a>
        </div>
        <div className="lg:col-span-7 lg:pl-6">
          <RouteMap />
        </div>
      </section>

      {/* ---------- Service chapters ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl border-t border-foreground/15 pt-12">
          <p className="eyebrow text-muted-foreground">{t.home.chaptersEyebrow}</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)]">{t.home.chaptersTitle}</h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">{t.home.chaptersIntro}</p>
        </div>

        <div className="mt-12">
          {SERVICES.map((s, i) => {
            const copy = t.services[s.key];
            const flip = i % 2 === 1;
            return (
              <article key={s.key} className="relative pl-7 sm:pl-12" style={{ "--route": s.color } as CSSProperties}>
                {/* The service's own line, with its station. */}
                <span aria-hidden="true" className="absolute bottom-0 left-1.5 top-0 w-1.5 rounded-full bg-route sm:left-3" />
                <span aria-hidden="true" className="absolute left-0 top-14 size-[1.125rem] rounded-full border-4 border-route bg-card sm:left-1.5 lg:top-24" />

                <div className="grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12 lg:py-20">
                  <div className={cn("min-w-0 lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                    <p aria-hidden="true" className="font-display text-7xl leading-none text-route lg:text-8xl">
                      {s.no}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.75rem,8.5vw,2.25rem)] lg:text-5xl">{copy.name}</h3>
                    <p className="mt-4 text-xl font-medium">{copy.tagline}</p>
                    <p className="mt-3 max-w-[48ch] text-muted-foreground">{copy.summary}</p>
                    <Link to="/services/$slug" params={{ slug: s.slug }} className="link-route mt-5">
                      {t.common.viewService}
                      <span className="sr-only">: {copy.name}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <ServiceVisual service={s} name={copy.name} labels={copy.object} flip={flip} className={cn("reveal pt-6 lg:col-span-6", flip ? "lg:order-1" : "lg:col-start-7")} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- Why choose SINAPI ---------- */}
      <section className="mt-16 bg-deep text-deep-foreground" style={{ backgroundImage: "var(--grain)" }}>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="eyebrow text-deep-foreground/70">{t.home.whyEyebrow}</p>
          <h2 className="mt-4 max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)]">{t.home.whyTitle}</h2>
          <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* The line draws itself across the four reasons, then a light keeps travelling along it. */}
            <li aria-hidden="true" className="absolute inset-x-0 top-1.5 hidden h-2 overflow-hidden rounded-full bg-deep-foreground/10 lg:block">
              <motion.span
                className="bg-rainbow block size-full origin-left rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 1.4, ease: [0.3, 0.6, 0.2, 1] }}
              />
              <span className="pulse-travel" />
            </li>
            {t.home.why.map((item, i) => (
              <li key={item.title} className="reveal relative lg:pt-12" style={{ "--route": WHY_COLORS[i % WHY_COLORS.length] } as CSSProperties}>
                <motion.span
                  aria-hidden="true"
                  className="absolute left-5 top-0 hidden size-5 rounded-full border-4 border-route bg-deep lg:block"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.25 + i * 0.3 }}
                />
                <div className="card-live group relative h-full overflow-hidden rounded-xl border border-deep-foreground/15 bg-deep-foreground/5 p-5 hover:bg-deep-foreground/10">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-25 bg-route transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <p className="font-display text-4xl leading-none text-route transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 origin-left">0{i + 1}</p>
                  <h3 className="mt-3 text-2xl">{item.title}</h3>
                  <ul className="mt-3 space-y-2 text-deep-foreground/85">
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Company introduction ---------- */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <p className="eyebrow text-muted-foreground">{t.home.introEyebrow}</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)]">{t.home.introTitle}</h2>
          <p className="mt-6 max-w-[58ch] text-lg text-muted-foreground">{t.home.introBody}</p>
          <Link to="/about" className="link-route mt-6">
            {t.home.introLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <div className="relative mt-10 hidden h-56 sm:block">
            <PhotoPrint src={aboutDesk.url} alt="SINAPI" className="bob absolute left-0 top-0 -rotate-3" />
            <PhotoPrint src={counter.url} alt="SINAPI" className="bob absolute left-44 top-6 rotate-2 [animation-delay:-3s]" />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <FactsBoard />
        </div>
      </section>

      {/* ---------- Partners ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-foreground/15 pt-12">
          <p className="eyebrow text-muted-foreground">{t.partners.eyebrow}</p>
          <Link to="/partners" className="link-route">
            {t.network.partnersLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <PartnerLogos compact className="mt-8" />
      </section>

      {/* ---------- Social ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-t border-foreground/15 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">{t.home.socialEyebrow}</p>
            <h2 className="mt-4 text-4xl">{t.home.socialTitle}</h2>
            <p className="mt-4 max-w-[48ch] text-muted-foreground">{t.home.socialBody}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { href: CONTACT.instagram, label: t.home.socialInstagram, Icon: Instagram, name: "Instagram", skin: "social-insta" },
              { href: CONTACT.facebook, label: t.home.socialFacebook, Icon: Facebook, name: "Facebook", skin: "social-facebook" },
            ].map(({ href, label, Icon, name, skin }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={label} className={cn("social-card group", skin)}>
                <Icon className="social-ghost" strokeWidth={1} aria-hidden="true" />
                <span className="flex items-start justify-between">
                  <span className="relative flex size-14 items-center justify-center rounded-2xl bg-social-foreground/20 transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full bg-social-foreground text-foreground transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </span>
                <span>
                  <span className="block font-display text-3xl tracking-tight">{name}</span>
                  <span className="mt-1 block font-mono text-sm">@sinapicompany</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-20 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)]">{t.home.ctaTitle}</h2>
          <p className="mt-4 max-w-[46ch] text-lg text-muted-foreground">{t.home.ctaBody}</p>
          <Link to="/contact" className="btn-tactile mt-8">
            {t.common.enquire}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
