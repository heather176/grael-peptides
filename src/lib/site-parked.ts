/**
 * Public storefront kill switch.
 *
 * `true`  — every public path renders the parked page (no catalog, cart, or checkout).
 * `false` — restore the shop. Revert parked `production-site/` HTML from git as well.
 *
 * Storefront source stays in the repo; this flag only changes what is served.
 */
export const SITE_PARKED = true;
