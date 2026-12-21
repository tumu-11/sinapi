import type { CSSProperties } from "react";

import { useT } from "@/content";
import { BANKS, SERVICES } from "@/content/site";

/** Banks and mobile-money services SINAPI serves as an agent (list supplied by SINAPI). Names only. */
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
            className="surface-paper card-live group relative flex min-h-20 items-center overflow-hidden rounded-lg py-3 pl-6 pr-3"
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-route transition-[width] duration-300 ease-out group-hover:w-3" />
            {"logo" in bank ? (
              <img
                src={bank.logo}
                alt={bank.name}
                width={240}
                height={120}
                loading="lazy"
                decoding="async"
                className="max-h-12 w-auto max-w-full object-contain"
              />
            ) : (
              <span className="min-w-0 break-words font-display text-lg leading-tight tracking-tight sm:text-xl">{bank.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
