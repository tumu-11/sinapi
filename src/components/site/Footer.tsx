import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";

import { useT } from "@/content";
import { CONTACT, SERVICES } from "@/content/site";

import { LangSwitch } from "./LangSwitch";

export function Footer() {
  const t = useT();
  const linkClass =
    "flex min-h-11 items-center text-deep-foreground/85 underline-offset-4 transition-colors duration-150 hover:text-deep-foreground hover:underline";
  return (
    <footer className="relative mt-24 overflow-hidden bg-deep text-deep-foreground">
      {/* Five routes run along the top edge and merge: the wayfinding signature, closing the page. */}
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" className="block h-10 w-full">
        {SERVICES.map((s, i) => (
          <path
            key={s.key}
            d={`M0 ${6 + i * 7} H${520 + i * 20} L${560 + i * 20} 20 H1200`}
            fill="none"
            stroke={s.color}
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-display text-4xl tracking-tight">SINAPI Company</p>
          <p className="mt-3 max-w-xs text-deep-foreground/80">{t.footer.tagline}</p>
          <div className="mt-6">
            <LangSwitch tone="deep" id="footer" />
          </div>
        </div>

        <nav aria-label={t.footer.services} className="lg:col-span-3">
          <h2 className="eyebrow font-mono text-deep-foreground/60">{t.footer.services}</h2>
          <ul className="mt-3">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  <span className="mr-3 h-[3px] w-4 rounded-full" style={{ backgroundColor: s.color }} />
                  {t.services[s.key].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.company} className="lg:col-span-2">
          <h2 className="eyebrow font-mono text-deep-foreground/60">{t.footer.company}</h2>
          <ul className="mt-3">
            <li><Link to="/about" className={linkClass}>{t.nav.about}</Link></li>
            <li><Link to="/network" className={linkClass}>{t.nav.network}</Link></li>
            <li><Link to="/partners" className={linkClass}>{t.nav.partners}</Link></li>
            <li><Link to="/contact" className={linkClass}>{t.nav.contact}</Link></li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow font-mono text-deep-foreground/60">{t.footer.contact}</h2>
          <ul className="mt-3">
            <li><a href={CONTACT.tel} className={linkClass}>{CONTACT.phone}</a></li>
            <li><a href={CONTACT.mailto} className={linkClass}>{CONTACT.email}</a></li>
            <li>
              <a href={CONTACT.maps} target="_blank" rel="noreferrer" className={`${linkClass} items-start py-2`}>
                <span>
                  {CONTACT.address[0]}
                  <br />
                  {CONTACT.address[1]}
                  <br />
                  {CONTACT.city}
                </span>
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={t.home.socialInstagram}
              className="flex size-12 items-center justify-center rounded-md border border-deep-foreground/25 transition-colors duration-150 hover:bg-deep-foreground/10"
            >
              <Instagram className="size-5" aria-hidden="true" />
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label={t.home.socialFacebook}
              className="flex size-12 items-center justify-center rounded-md border border-deep-foreground/25 transition-colors duration-150 hover:bg-deep-foreground/10"
            >
              <Facebook className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-deep-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-deep-foreground/70 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} SINAPI Company. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
