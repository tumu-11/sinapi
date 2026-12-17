import { useRouterState } from "@tanstack/react-router";
import { useSyncExternalStore } from "react";

import { en, type Dict } from "./en";
import { fr } from "./fr";
import type { Lang } from "./site";

export type { Dict };

export function dict(lang: Lang): Dict {
  return lang === "fr" ? fr : en;
}

function toLang(value: unknown): Lang {
  return value === "fr" ? "fr" : "en";
}

// A switch made in the browser applies at once, before the server confirms the saved choice.
let chosen: Lang | null = null;
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function chooseLang(next: Lang) {
  chosen = next;
  listeners.forEach((fn) => fn());
}

/** Language chosen by the visitor: their switch in this visit, else the one loaded by the root route. */
export function useLang(): Lang {
  const loaded = useRouterState({ select: (s) => toLang(s.matches[0]?.loaderData) });
  const picked = useSyncExternalStore(
    subscribe,
    () => chosen,
    () => null,
  );
  return picked ?? loaded;
}

export function useT(): Dict {
  return dict(useLang());
}

/** For head(): the root match carries the language. */
export function langOfMatches(matches: ReadonlyArray<{ loaderData?: unknown }>): Lang {
  return toLang(matches[0]?.loaderData);
}

type PageKey = "home" | "about" | "services" | "network" | "partners" | "contact";

export function pageHead(matches: ReadonlyArray<{ loaderData?: unknown }>, page: PageKey) {
  const m = dict(langOfMatches(matches)).meta[page];
  return headFor(m.title, m.description);
}

export function headFor(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
