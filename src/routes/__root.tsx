import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { HeadContent, Outlet, Scripts, createRootRoute, redirect } from "@tanstack/react-router";
import { ParkedPage } from "@/components/parked-page";
import { SITE_PARKED } from "@/lib/site-parked";
import appCss from "../styles.css?url";

const APP_NAME = SITE_PARKED ? "Grael" : "Grael Peptides";
const SITE_URL = "https://graelpeptides.com";

function parkedHead() {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "This site is unavailable." },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#fafafa" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: "This site is unavailable." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: APP_NAME },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "any" },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16.png?v=2", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
  };
}

function storefrontHead() {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content: "Grael Peptides — research-use materials with Traceabl batch COAs. RUO.",
      },
      { name: "theme-color", content: "#fafafa" },
      { property: "og:title", content: APP_NAME },
      {
        property: "og:description",
        content: "Lab-tested research products. Traceabl COAs. Pre-sale open. RUO.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: APP_NAME },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "any" },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16.png?v=2", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
  };
}

export const Route = createRootRoute({
  beforeLoad: ({ location }) => {
    if (!SITE_PARKED) return;
    if (location.pathname !== "/") {
      throw redirect({ to: "/" });
    }
  },
  head: () => (SITE_PARKED ? parkedHead() : storefrontHead()),
  shellComponent: RootDocument,
  component: () => (SITE_PARKED ? <ParkedPage /> : <Outlet />),
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        {SITE_PARKED ? <ParkedPage /> : children}
        <Analytics />
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  );
}
