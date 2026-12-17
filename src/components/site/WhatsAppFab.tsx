import { useT } from "@/content";
import { CONTACT } from "@/content/site";

import { WhatsAppIcon } from "./Icons";

export function WhatsAppFab() {
  const t = useT();
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label={t.common.whatsappAria}
      className="fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-raised transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0.5"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
