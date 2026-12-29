# A2P privacy + terms source HTML

Cleaned per-brand HTML to paste into the WordPress brand records.

## Source

Each file is the right-column body extracted from the relevant Comfort Keepers
office privacy page, with every "Comfort Keepers" / "Comfort Keeper's" reference
substituted for the franchisee LLC name, all `comfortkeepers.com` links and the
`/offices/<state>/<city>/...` relative links stripped, and the CCPA back-link
paragraph removed (it pointed at the franchisor's CCPA page).

| Brand | LLC substituted | Source page |
|---|---|---|
| trustedcomfortcare.com | Seattle Care, LLC | comfortkeepers.com/offices/washington/seattle/privacy-policy/ |
| trustedhomecare.us | Betpat Corp | comfortkeepers.com/offices/north-carolina/cary/privacy-policy/ |
| trustedrespitecare.com | NAB Homecare Inc | comfortkeepers.com/offices/virginia/virginia-beach/privacy-policy/ |

The source page bundles the Privacy Policy and the SMS Terms & Conditions in a
single document, so the `privacy-*.html` and `terms-*.html` files are
**identical content** per brand. Paste each into its matching ACF field.

## Paste targets (per brand record in WP admin)

For brand 939 (Trusted Comfort Care):
- `privacy-trustedcomfortcare.com.html` → **Legal Pages → Privacy Policy Body (HTML)**
- `terms-trustedcomfortcare.com.html` → **Legal Pages → Terms of Service Body (HTML)**

For brand 940 (Trusted Home Care) and brand 941 (Trusted Respite Care): same
pattern with the matching files.

## What's still left after paste

Search the pasted body for `privacy@corp.` and `privacy@example.com` — the
source has a placeholder corporate email that wasn't replaced (the franchisor's
template never filled it in). Replace with the real address you want HELP
emails routed to before A2P submission.

The carrier-canonical SMS non-sharing clause is already present near the bottom
("No mobile information will be shared with third parties/affiliates for
marketing/promotional purposes…"). Don't remove it.
