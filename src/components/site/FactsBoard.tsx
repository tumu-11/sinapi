import { useT } from "@/content";

/** Figures published on SINAPI's current website, shown as a counter board. */
export function FactsBoard() {
  const t = useT();
  return (
    <div className="surface-paper rounded-lg p-3">
      <dl className="surface-recessed divide-y divide-foreground/10 rounded-md">
        {t.home.facts.map((f) => (
          <div key={f.label} className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] items-baseline gap-4 px-4 py-4">
            <dd className="order-1 font-display text-4xl tracking-tight sm:text-5xl">{f.value}</dd>
            <dt className="order-2 text-muted-foreground">{f.label}</dt>
          </div>
        ))}
      </dl>
      <p className="eyebrow px-2 pb-1 pt-3 text-muted-foreground">{t.common.source}</p>
    </div>
  );
}
