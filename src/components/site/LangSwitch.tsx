import { useRouter } from "@tanstack/react-router";
import { motion } from "motion/react";

import { useLang, useT } from "@/content";
import type { Lang } from "@/content/site";
import { cn } from "@/lib/utils";

const LANGS: readonly Lang[] = ["en", "fr"];

/** A small physical toggle: recessed track, raised thumb. */
export function LangSwitch({ tone = "light", id }: { tone?: "light" | "deep"; id: string }) {
  const lang = useLang();
  const t = useT();
  const router = useRouter();

  function choose(next: Lang) {
    if (next === lang) return;
    document.cookie = `sinapi_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    void router.invalidate();
  }

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "relative inline-flex rounded-full p-1",
        tone === "light" ? "surface-recessed" : "bg-foreground/40 shadow-recessed",
      )}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === lang}
          onClick={() => choose(l)}
          className={cn(
            "relative z-10 flex h-9 min-w-11 items-center justify-center rounded-full px-3 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150",
            l === lang
              ? "text-primary-foreground"
              : tone === "light"
                ? "text-muted-foreground hover:text-foreground"
                : "text-deep-foreground/80 hover:text-deep-foreground",
          )}
        >
          {l === lang && (
            <motion.span
              layoutId={`lang-thumb-${id}`}
              className="absolute inset-0 -z-10 rounded-full bg-primary shadow-raised"
              transition={{ type: "spring", stiffness: 520, damping: 38 }}
            />
          )}
          {l}
        </button>
      ))}
    </div>
  );
}
