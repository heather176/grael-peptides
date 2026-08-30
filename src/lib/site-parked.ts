/**
 * Public storefront takedown switch.
 *
 * `true`  — every public URL renders the parked page (no catalog, cart, or checkout).
 * `false` — restore the shop. Revert `vercel.json` rewrites and
 *           `production-site/index.html` in the same change (see README).
 *
 * Catalog, Stripe links, and route files stay in the repo. Do not delete them.
 */
export const SITE_PARKED = true;
