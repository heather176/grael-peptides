import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { ParkedPage } from "@/components/parked-page";
import { SITE_PARKED } from "@/lib/site-parked";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: AppErrorComponent,
    ...(SITE_PARKED ? { defaultNotFoundComponent: ParkedPage } : {}),
    defaultPreload: SITE_PARKED ? undefined : "intent",
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
