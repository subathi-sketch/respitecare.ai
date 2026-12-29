/**
 * Dev-only host swap. In development, requests to `<sub>.respitecare.localhost`
 * are rewritten to `<sub>.respitecare.ai` before brand matching, so you can
 * hit any brand or city subdomain locally without /etc/hosts edits.
 *
 * Browsers resolve all `*.localhost` to 127.0.0.1 automatically.
 *
 * Add a new client domain by adding one entry below:
 *   "veteranscare.localhost": "veteranscare.ai",
 */
export const DEV_HOST_MAP: Record<string, string> = {
  "respitecare.localhost": "respitecare.ai",
  "trustedcomfortcare.localhost": "trustedcomfortcare.com",
  "trustedhomecare.localhost": "trustedhomecare.us",
  "trustedrespitecare.localhost": "trustedrespitecare.com",
  "comfortcare.localhost": "comfortcare.ai",
  "veteranshomecare.localhost": "veteranshomecare.ai",
  "veteranscareservices.localhost": "veteranscareservices.com",
  "trustedmemorycare.localhost": "trustedmemorycare.com",
  "sensimemphiscare.localhost": "sensimemphiscare.com",
  "24homecarenearme.localhost": "24homecarenearme.com",
  "eldercareservicesnearme.localhost": "eldercareservicesnearme.com",
  "seniorcompanioncarenearme.localhost": "seniorcompanioncarenearme.com",
  "trustedseniorcarenearme.localhost": "trustedseniorcarenearme.com",
  // Org-wide hosted forms. Registered as a brand whose domain is the full
  // subdomain, so resolveBrand() matches it on the exact-match branch rather
  // than reading "forms" as a city of wigoh.ai.
  "forms.wigoh.localhost": "forms.wigoh.ai",
};

/**
 * If `host` matches or is a subdomain of any DEV_HOST_MAP key, swap the
 * suffix to the production domain. Otherwise return `host` unchanged.
 *
 *   respitecare.localhost           → respitecare.ai
 *   memphis.respitecare.localhost   → memphis.respitecare.ai
 *   localhost                       → localhost (no entry, unchanged)
 *   foo.example.com                 → foo.example.com (no entry, unchanged)
 */
export function applyDevHostSwap(host: string): string {
  for (const [from, to] of Object.entries(DEV_HOST_MAP)) {
    if (host === from) return to;
    if (host.endsWith("." + from)) {
      return host.slice(0, -from.length) + to;
    }
  }
  return host;
}
