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
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { NowPlayingDock } from "@/components/site/NowPlayingDock";
import { RevealObserver } from "@/components/kk/primitives";
import { PlayerProvider } from "@/lib/player";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="pegboard flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="header-card bg-gold text-[8rem] text-ink">404</h1>
        <h2 className="mt-10 text-5xl text-ink">Not on the shelf</h2>
        <p className="mt-4 text-ink-3">That record isn't in the bins. Try the front of the shop.</p>
        <Link to="/" className="btn btn-ink mt-8">
          Back to the front
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="pegboard flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="text-6xl text-ink">This page didn't load</h1>
        <p className="mt-4 text-ink-3">Something went wrong on our end. Try again, or head back to the front.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn-red"
          >
            Try again
          </button>
          <a href="/" className="btn btn-line">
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
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Klondike Kat — The Lyrical Lion" },
      {
        name: "description",
        content:
          "Official site of Klondike Kat, Houston underground rap pioneer and South Park Coalition member. Music, videos, merch, shows and booking.",
      },
      { name: "author", content: "Klondike Kat" },
      { property: "og:site_name", content: "Klondike Kat" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0e0d0b" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Permanent+Marker&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
      <PlayerProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div className="app-shell-pad flex min-h-screen flex-col">
          <Header />
          <main id="main" className="flex-1">
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </main>
          <Footer />
        </div>
        <NowPlayingDock />
        <MobileTabBar />
        <RevealObserver />
        <Toaster />
      </PlayerProvider>
    </QueryClientProvider>
  );
}
