import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestHeader } from "@tanstack/react-start/server";

import type { Lang } from "@/content/site";

export const LANG_COOKIE = "sinapi_lang";

/** Language for this visitor: their saved choice, else French for French-speaking browsers, else English. */
export const getLang = createServerFn({ method: "GET" }).handler(async (): Promise<Lang> => {
  const saved = getCookie(LANG_COOKIE);
  if (saved === "en" || saved === "fr") return saved;
  const accept = getRequestHeader("accept-language") ?? "";
  return accept.trim().toLowerCase().startsWith("fr") ? "fr" : "en";
});
