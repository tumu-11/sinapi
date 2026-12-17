import { useT } from "@/content";

/** Visible placeholder for information SINAPI still has to supply. Never replaced by invented copy. */
export function Confirm({ children, block = false }: { children: string; block?: boolean }) {
  const t = useT();
  const Tag = block ? "p" : "span";
  return (
    <Tag className="inline-flex max-w-full items-baseline gap-2 rounded-sm border border-dashed border-foreground/40 bg-accent/60 px-2 py-1 text-sm leading-snug text-foreground">
      <span className="shrink-0 font-mono text-xs font-semibold tracking-wider">[{t.common.toConfirm}]</span>
      <span className="min-w-0">{children}</span>
    </Tag>
  );
}
