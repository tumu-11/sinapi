import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Phone } from "lucide-react";
import type { CSSProperties } from "react";

import aboutDesk from "@/assets/photo-about-desk.jpg.asset.json";
import counter from "@/assets/photo-counter.jpg.asset.json";
import { FactsBoard } from "@/components/site/FactsBoard";
import { ContactDetails } from "@/components/site/ContactDetails";
import { Magnetic } from "@/components/site/Magnetic";
import { RouteMap } from "@/components/site/RouteMap";
import { PhotoPrint, TactileObject } from "@/components/site/TactileObjects";
import { pageHead, useT } from "@/content";
import { CONTACT, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

// No og:image here: hosting supplies the social preview for the home page.
export const Route = createFileRoute("/")({
  head: ({ matches }) => pageHead(matches, "home"),
  component: Home,
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// Each chapter gets its own composition: object tilt, print position and which side leads.
const LAYOUT = [
  { flip: false, tilt: "-rotate-3", print: "right-0 top-0 rotate-6" },
  { flip: true, tilt: "rotate-2", print: "bottom-0 left-0 -rotate-6" },
  { flip: false, tilt: "-rotate-2", print: "bottom-0 right-2 rotate-3" },
  { flip: true, tilt: "rotate-3", print: "right-0 top-2 -rotate-3" },
  { flip: false, tilt: "-rotate-1", print: "bottom-0 left-0 -rotate-6" },
] as const;

function Home() {
  const t = useT();
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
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
            const layout = LAYOUT[i] ?? LAYOUT[0];
            return (
              <article key={s.key} className="relative pl-7 sm:pl-12" style={{ "--route": s.color } as CSSProperties}>
                {/* The service's own line, with its station. */}
                <span aria-hidden="true" className="absolute bottom-0 left-1.5 top-0 w-1.5 rounded-full bg-route sm:left-3" />
                <span aria-hidden="true" className="absolute left-0 top-14 size-[1.125rem] rounded-full border-4 border-route bg-card sm:left-1.5 lg:top-24" />

                <div className="grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12 lg:py-20">
                  <div className={cn("min-w-0 lg:col-span-5", layout.flip && "lg:order-2 lg:col-start-8")}>
                    <p aria-hidden="true" className="font-display text-7xl leading-none text-route lg:text-8xl">
                      {s.no}
                    </p>
                    <h3 className="mt-3 text-4xl lg:text-5xl">{copy.name}</h3>
                    <p className="mt-4 text-xl font-medium">{copy.tagline}</p>
                    <p className="mt-3 max-w-[48ch] text-muted-foreground">{copy.summary}</p>
                    <Link to="/services/$slug" params={{ slug: s.slug }} className="link-route mt-5">
                      {t.common.viewService}
                      <span className="sr-only">: {copy.name}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className={cn("reveal relative flex min-h-80 min-w-0 items-center justify-center py-8 lg:col-span-7", layout.flip && "lg:order-1")}>
                    <TactileObject service={s.key} labels={copy.object} className={cn("flex w-full justify-center", layout.tilt)} />
                    <PhotoPrint src={s.photo} alt={copy.name} className={cn("absolute hidden w-44 sm:block", layout.print)} />
                  </div>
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
          <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute left-0 right-0 top-2 hidden h-1 rounded-full bg-leaf lg:block" />
            {t.home.why.map((item, i) => (
              <li key={item.title} className="relative lg:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0 hidden size-5 rounded-full border-4 border-leaf bg-deep lg:block" />
                <p className="font-mono text-xs text-deep-foreground/60">0{i + 1}</p>
                <h3 className="mt-2 text-2xl">{item.title}</h3>
                <ul className="mt-3 space-y-2 text-deep-foreground/85">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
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
            <PhotoPrint src={aboutDesk.url} alt="SINAPI" className="absolute left-0 top-0 -rotate-3" />
            <PhotoPrint src={counter.url} alt="SINAPI" className="absolute left-44 top-6 rotate-2" />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <FactsBoard />
        </div>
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
              { href: CONTACT.instagram, label: t.home.socialInstagram, Icon: Instagram, name: "Instagram" },
              { href: CONTACT.facebook, label: t.home.socialFacebook, Icon: Facebook, name: "Facebook" },
            ].map(({ href, label, Icon, name }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={label} className="btn-tactile btn-paper h-auto min-h-32 flex-col items-start justify-between gap-6 whitespace-normal p-5">
                <Icon className="size-8" aria-hidden="true" />
                <span>
                  <span className="block font-display text-2xl tracking-tight">{name}</span>
                  <span className="mt-1 block font-mono text-sm font-normal text-muted-foreground">@sinapicompany</span>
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
