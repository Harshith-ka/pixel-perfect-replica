import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { LionCrest } from "@/components/LionCrest";
import { SiteLayout } from "@/components/SiteLayout";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <section className="palace-grid-bg flex min-h-[70vh] items-center justify-center px-4 py-20">
        <div className="max-w-lg rounded-xl border border-primary/30 bg-card/85 p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/45 bg-background text-primary">
            <LionCrest className="h-8 w-8" />
          </div>
          <p className="mt-5 text-xs font-bold tracking-[0.26em] text-primary uppercase">
            Chamber Sealed · 404
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-foreground sm:text-5xl">
            Beyond the Gates
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            The corridor you requested does not appear in Bablu’s ledger. Return to the Chandelier
            Hall to explore the House of Sheru.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-xs font-bold tracking-[0.18em] text-primary-foreground uppercase transition-colors hover:bg-gold-bright"
            >
              Return to the Palace
            </Link>
            <Link
              to="/"
              hash="pride"
              className="inline-flex items-center justify-center rounded-sm border border-primary/40 bg-background px-6 py-3 text-xs font-semibold tracking-[0.18em] text-foreground uppercase transition-colors hover:border-primary hover:text-primary"
            >
              Meet the Pride
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-xl border border-primary/30 bg-card p-8 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          This chamber did not load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something unexpected occurred on our end. You can try again or return to the palace.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-gold-bright"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-sm border border-primary/40 bg-background px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:border-primary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "House of Sheru — Sheru Bhai, Bablu & Kaalu" },
      {
        name: "description",
        content:
          "Enter the House of Sheru. Meet Sheru Bhai, Bablu, and Kaalu — sovereignty, strategy, and unbroken loyalty.",
      },
      { property: "og:title", content: "House of Sheru — Sheru Bhai, Bablu & Kaalu" },
      {
        property: "og:description",
        content:
          "Enter the House of Sheru. Meet Sheru Bhai, Bablu, and Kaalu — sovereignty, strategy, and unbroken loyalty.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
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

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
