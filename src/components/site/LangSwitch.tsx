import { useRouter } from "@tanstack/react-router";
import { motion } from "motion/react";
import { flushSync } from "react-dom";

import { chooseLang, useLang, useT } from "@/content";
import type { Lang } from "@/content/site";
import { cn } from "@/lib/utils";

const LANGS: readonly Lang[] = ["fr", "en"];

/** A small physical toggle: recessed track, raised thumb. */
export function LangSwitch({ tone = "light", id }: { tone?: "light" | "deep"; id: string }) {
  const lang = useLang();
  const t = useT();
  const router = useRouter();

  function choose(next: Lang) {
    if (next === lang) return;
    document.cookie = `sinapi_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    // Swap every text in one frame and cross-fade the page; no reload, scroll position and forms are kept.
    const apply = () => {
      flushSync(() => chooseLang(next));
      document.documentElement.lang = next;
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "startViewTransition" in document) document.startViewTransition(apply);
    else apply();
    // Reload the saved language so page titles follow, and keep the visitor where they were reading.
    const y = window.scrollY;
    const stay = () => window.scrollTo({ top: y, behavior: "instant" });
    const off = router.subscribe("onRendered", () => {
      off();
      stay();
    });
    void router.invalidate().then(stay);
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
