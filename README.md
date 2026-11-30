# SP Siam Ahmed — All Websites Hub

A Bengali-first directory hub listing all 66 websites by SP Siam Ahmed, at https://spsiamahmed.github.io/main/

## Design direction (3 lines)
1. Product: a directory hub that helps any visitor find one of 66 websites in seconds.
2. Style family: clean modern — flat cards, generous whitespace, one accent, no decoration for its own sake.
3. Keywords: clear, calm, trustworthy.

Design tokens are semantic CSS custom properties in `:root` in `css/style.css` (`--color-primary`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`, `--font-heading`, `--font-body`, `--space-*`, `--radius-*`, `--shadow-*`). Components use tokens only — no raw hex in components. Fonts: Noto Sans Bengali / Hind Siliguri + Inter (system stack, no render-blocking web-font download). Mobile-first, 320–1920px, no horizontal scroll, 44px touch targets, SVG icons only, no emoji.

## Files
- `index.html` — hero, intro, search + filters, all 66 sites grouped
- `features.html`, `how-to.html`, `faq.html`, `developer.html`, `404.html` (noindex, not in sitemap)
- `css/style.css`, `css/responsive.css`
- `js/app.js`, `js/modules/sites.js` (single source of truth for the 66 links)
- `favicon.svg`, `manifest.json`, `robots.txt`, `sitemap.xml` (exactly 5 URLs), `llms.txt`

## Groups (66 total)
- SP Siam Ahmed Projects: 31 cards (30 verified-live projects + central portfolio)
- Main Websites: 10
- Shops & TopUp: 13
- Tools & More: 7
- Portfolio & Agency: 5

## Verification note
Only the 30 SP Siam Ahmed Projects were verified live on 2026-11-30 — those 30 cards carry a "Verified live" badge. The other 36 links come from the owner's records and carry no verification badge; this is stated on the home page.

## Honesty
Bio: SP Siam Ahmed, Full Stack Web Developer, CEO of Nlith Agency, HSC student at Katiadi Government College. No invented clients, awards, testimonials, reviews, ratings, traffic or rankings. No promise of any Google ranking position.

## Deploy
Upload the contents of this folder to the root of the GitHub repo `Spsiamahmed/main` (GitHub Pages). No build step, no backend.

## Local check
```bash
node --check js/app.js && node --check js/modules/sites.js
python3 -m http.server 8000
# then confirm every file returns HTTP 200
```
