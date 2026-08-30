import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ParkedPage } from "@/components/parked-page";
import { SiteShell } from "@/components/site-shell";
import { SITE_PARKED } from "@/lib/site-parked";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  if (SITE_PARKED) return <ParkedPage />;
  return (
    <SiteShell>
      <Outlet />
    </SiteShell>
  );
}
