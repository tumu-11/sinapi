import type { CSSProperties } from "react";

import { useT } from "@/content";
import { BANKS, SERVICES } from "@/content/site";

/** Banks and mobile-money services SINAPI serves as an agent (list supplied by SINAPI), each with its logo and name. */
export function BankList() {
  const t = useT();
  return (
    <div>
      <h2 className="text-4xl">{t.partners.banksTitle}</h2>
      <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">{t.partners.banksLead}</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {BANKS.map((bank, i) => (
          <li
            key={bank.name}
            style={{ "--route": SERVICES[i % SERVICES.length]?.color ?? "var(--primary)" } as CSSProperties}
            className="card-live group relative flex flex-col overflow-hidden rounded-lg border border-foreground/10 bg-plate shadow-paper"
          >
            <span className="flex h-24 items-center justify-center px-4 py-3 sm:h-28">
              <img
                src={bank.logo}
                alt=""
                width={bank.width}
                height={bank.height}
                loading="lazy"
                decoding="async"
                className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-110"
              />
            </span>
            <span className="border-t border-foreground/10 px-3 py-2 text-center text-sm font-semibold leading-tight text-foreground">{bank.name}</span>
            <span aria-hidden="true" className="h-1.5 origin-left scale-x-30 bg-route transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </li>
        ))}
      </ul>
    </div>
  );
}
