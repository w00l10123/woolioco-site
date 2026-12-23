# woolioco-site

Public website for WoolioCO. Plain HTML, CSS and two small scripts, no build step. This repo is PUBLIC: no secrets, private numbers or personal notes here.

## Laws
- **A push to `main` publishes the site** (GitHub Pages). Work on a branch, show Will, push only on his yes.
- Real photographs only. No AI or computer-made images, no stacked boxes, no other company's logo in view. Credit each photo in `README.md`.
- Look: white page, black text, color only in photos, light motion. Clean, simple, premium. Use Will's own logo, never redraw it.
- Copy uses known facts only. Sales and unit totals come from Sellerboard, all time; the footer disclaimer covers them. Stock photos must not be described as our own facility or staff.
- Email shown is will@woolioco.com, in `index.html` (contact block, form `data-email`, JSON-LD).
- Commits use the GitHub noreply address, never a personal one.

## Check before showing
`node tools/check.mjs` (or with a URL). Every size should show overflow, cut, hid, clipped, broken and deadAnchors at 0. No dev server needed: open `index.html` directly. Windows animations are off on Will's PC, so he sees motion on his phone only.

## Current state (2026-12-23)
Live at https://w00l10123.github.io/woolioco-site/ . woolioco.com does not point here yet.

## Put it on woolioco.com
1. Will signs in to Namecheap himself. Save the current DNS answers for the domain first.
2. Check the addresses against GitHub's custom domain docs, then add apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 and `www` CNAME to `w00l10123.github.io`.
3. Do not touch MX, the SPF TXT record, or any other subdomain. Those run live apps and email.
4. Only then set the Pages custom domain to `woolioco.com` (adds a `CNAME` file; pull it). Setting it earlier breaks the github.io address.
5. When the certificate is ready, turn on Enforce HTTPS. Check https://woolioco.com and www, rerun the check with the URL, and compare DNS with step 1.
6. Remove this section and update "Current state".

## Other branches
- `old-webflow-site` (GitHub): offline copy of the Webflow site. Leave alone.
- `designs` (local only, never push without Will's word): the A and C design round and image scripts.
