import { createRouter } from "@tanstack/react-router";
import { ParkedPage } from "@/components/parked-page";
import { AppErrorComponent } from "@/lib/error-component";
import { SITE_PARKED } from "@/lib/site-parked";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: SITE_PARKED ? () => <ParkedPage /> : AppErrorComponent,
    defaultNotFoundComponent: SITE_PARKED ? () => <ParkedPage /> : undefined,
    defaultPreload: SITE_PARKED ? false : "intent",
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
