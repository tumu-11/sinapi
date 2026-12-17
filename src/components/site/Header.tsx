import * as Dialog from "@radix-ui/react-dialog";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import logo from "@/assets/sinapi-logo.png.asset.json";
import { useT } from "@/content";
import { CONTACT, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./Icons";
import { LangSwitch } from "./LangSwitch";

const NAV = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/services", key: "services" },
  { to: "/network", key: "network" },
  { to: "/partners", key: "partners" },
  { to: "/contact", key: "contact" },
] as const;

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const t = useT();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        {t.nav.skip}
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-h-11 shrink-0 items-center" aria-label={t.meta.site}>
          <img src={logo.url} alt="SINAPI Company" width={425} height={190} className="h-11 w-auto" />
        </Link>

        <nav aria-label={t.nav.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center px-3 text-[0.95rem] font-medium transition-colors duration-150",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t.nav[item.key]}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-3 bottom-1 flex items-center"
                        transition={{ type: "tween", duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <span className="h-[3px] flex-1 rounded-full bg-primary" />
                        <span className="-ml-1 size-2 rounded-full border-2 border-primary bg-background" />
                      </motion.span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LangSwitch id="header" />
          </div>
          <Link to="/contact" className="btn-tactile hidden min-h-11 px-5 lg:inline-flex">
            {t.nav.enquire}
          </Link>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" aria-label={t.nav.menu} className="btn-tactile btn-paper size-12 min-h-12 px-0 lg:hidden">
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-deep text-deep-foreground duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-3 lg:hidden"
              >
                <Dialog.Title className="sr-only">{t.nav.main}</Dialog.Title>
                <div className="flex h-18 shrink-0 items-center justify-between px-4 sm:px-6">
                  <LangSwitch tone="deep" id="mobile" />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label={t.nav.close}
                      className="flex size-12 items-center justify-center rounded-md border border-deep-foreground/25 active:translate-y-px"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label={t.nav.main} className="flex-1 px-4 pb-6 pt-2 sm:px-6">
                  <ul>
                    {NAV.map((item, i) => {
                      const active = isActive(pathname, item.to);
                      return (
                        <li key={item.to} className="border-b border-deep-foreground/15">
                          <Link
                            to={item.to}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className="flex min-h-16 items-baseline gap-4 py-3"
                          >
                            <span className="w-7 font-mono text-xs text-deep-foreground/60">0{i + 1}</span>
                            <span className="font-display text-3xl tracking-tight">{t.nav[item.key]}</span>
                            {active && <span className="ml-auto size-2.5 self-center rounded-full bg-leaf" />}
                          </Link>
                          {item.key === "services" && (
                            <ul className="mb-3 ml-11 grid grid-cols-1 gap-x-4 min-[420px]:grid-cols-2">
                              {SERVICES.map((s) => (
                                <li key={s.key}>
                                  <Link
                                    to="/services/$slug"
                                    params={{ slug: s.slug }}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-11 items-center gap-3 text-base text-deep-foreground/85"
                                  >
                                    <span className="h-[3px] w-5 rounded-full" style={{ backgroundColor: s.color }} />
                                    {t.services[s.key].name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="grid shrink-0 grid-cols-2 gap-3 px-4 pb-6 sm:px-6">
                  <a href={CONTACT.tel} className="btn-tactile btn-paper px-3">
                    <Phone className="size-4" aria-hidden="true" />
                    {t.common.call}
                  </a>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn-tactile px-3">
                    <WhatsAppIcon className="size-4" />
                    {t.common.whatsapp}
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
