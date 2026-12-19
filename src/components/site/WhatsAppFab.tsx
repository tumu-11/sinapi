import { X } from "lucide-react";
import { useState } from "react";

import { useT } from "@/content";
import { CONTACT } from "@/content/site";

import { WhatsAppIcon } from "./Icons";

export function WhatsAppFab() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-5 sm:right-5">
      <section
        id="whatsapp-contact-panel"
        aria-labelledby="whatsapp-contact-title"
        hidden={!open}
        className="surface-paper mb-3 w-80 max-w-[calc(100vw-2rem)] rounded-xl p-5"
      >
        <h2 id="whatsapp-contact-title" className="font-display text-2xl">
          {t.common.whatsappTitle}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.common.whatsappBody}</p>
        <p className="mt-3 font-semibold">{CONTACT.phone}</p>
        <a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
          className="btn-tactile mt-4 w-full whitespace-normal px-3 text-center"
        >
          <WhatsAppIcon className="size-4 shrink-0" />
          {t.common.whatsappStart}
        </a>
      </section>
      <button
        type="button"
        aria-label={open ? t.common.whatsappClose : t.common.whatsappAria}
        aria-expanded={open}
        aria-controls="whatsapp-contact-panel"
        onClick={() => setOpen((value) => !value)}
        className={`ml-auto flex size-14 items-center justify-center rounded-full text-primary-foreground shadow-raised transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0.5 ${open ? "bg-primary" : "bg-whatsapp"}`}
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <WhatsAppIcon className="size-7" />}
      </button>
    </div>
  );
}
