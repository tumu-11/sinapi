import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { useLang, useT } from "@/content";
import { getLang } from "@/lib/lang.functions";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PRELOADER_SCRIPT, Preloader } from "@/components/site/Preloader";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <p className="eyebrow text-muted-foreground">404</p>
      <h1 className="mt-4 text-5xl">{t.common.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.common.notFoundBody}</p>
      <Link to="/" className="btn-tactile mt-8">
        {t.common.backHome}
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const t = useT();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-4 py-24 sm:px-6">
      <h1 className="text-4xl">{t.common.errorTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.common.errorBody}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="btn-tactile"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          {t.common.retry}
        </button>
        <a href="/" className="btn-tactile btn-paper">
          {t.common.backHome}
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // The visitor's language (cookie, else browser preference). Re-read only when they switch.
  loader: () => getLang(),
  staleTime: Infinity,
  head: () => ({
    // Never add og:image or twitter:image here: every page without its own would inherit it.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SINAPI Company" },
      {
        name: "description",
        content:
          "SINAPI Company, travel, logistics, financial services, telecommunications and recruitment under one name.",
      },
      { name: "author", content: "SINAPI Company" },
      { name: "theme-color", content: "#0b3b31" },
      { property: "og:site_name", content: "SINAPI Company" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,400..600,0..100&family=Instrument+Sans:wght@400..700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = useLang();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // The first page is server-rendered and visible at once; only later navigations animate in.
  const first = useRef(pathname);
  const isFirst = first.current === pathname;
  if (!isFirst) first.current = "";

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <Preloader />
        <Header />
        {!isFirst && (
          <motion.div
            key={`line-${pathname}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 origin-left bg-leaf"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{
              scaleX: { duration: 0.35, ease: "easeOut" },
              opacity: { duration: 0.2, delay: 0.3 },
            }}
          />
        )}
        <motion.main
          id="main"
          key={pathname}
          initial={isFirst ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {/* Required: nested routes render here. */}
          <Outlet />
        </motion.main>
        <Footer />
        <WhatsAppFab />
      </MotionConfig>
    </QueryClientProvider>
  );
}
