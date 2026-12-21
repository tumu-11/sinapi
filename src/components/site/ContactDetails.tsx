import { Mail, MapPin, Phone } from "lucide-react";

import { useT } from "@/content";
import { CONTACT } from "@/content/site";

import { WhatsAppIcon } from "./Icons";

/** Verified contact channels only (sinapi.global). */
export function ContactDetails() {
  const t = useT();
  const row = "grid min-h-14 grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-3 border-b border-foreground/10 py-3 transition-colors duration-150 hover:bg-muted/60";
  const icon = "surface-recessed flex size-11 items-center justify-center rounded-md";
  return (
    <ul className="surface-paper rounded-lg px-4">
      <li>
        <a href={CONTACT.tel} className={row}>
          <span className={icon}><Phone className="size-5" aria-hidden="true" /></span>
          <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{t.common.call}</span><span className="font-semibold">{CONTACT.phone}</span></span>
        </a>
      </li>
      <li>
        <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className={row}>
          <span className={icon}><WhatsAppIcon className="size-5" /></span>
          <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{t.common.whatsapp}</span><span className="font-semibold">{CONTACT.phone}</span></span>
        </a>
      </li>
      <li>
        <a href={CONTACT.mailto} className={row}>
          <span className={icon}><Mail className="size-5" aria-hidden="true" /></span>
          <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{t.common.email}</span><span className="break-words font-semibold">{CONTACT.email}</span></span>
        </a>
      </li>
      <li>
        <a href={CONTACT.maps} target="_blank" rel="noreferrer" className={`${row} border-b-0`}>
          <span className={icon}><MapPin className="size-5" aria-hidden="true" /></span>
          <span className="min-w-0">
            <span className="eyebrow block text-muted-foreground">{t.common.address}</span>
            <span className="font-semibold">{CONTACT.address[0]}</span>
            <span className="block text-muted-foreground">{CONTACT.address[1]}</span>
            <span className="block font-semibold">{CONTACT.city}</span>
            <span className="text-sm underline underline-offset-4">{t.common.openMap}</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
