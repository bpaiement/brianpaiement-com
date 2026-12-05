# brianpaiement.com

Portfolio scaffold (not final). Plain static HTML, CSS and JS. No build step, no framework.

## Files

- `index.html`: page structure and copy. Every `TODO` is a placeholder for Brian.
- `style.css`: layout and design tokens (Word and Wheat colours and fonts as CSS variables;
  `data-theme="light"` or `data-theme="dark"` on `<html>` swaps the palette).
- `script.js`: theme switcher and scroll reveals (IntersectionObserver).
- `assets/`: hero screenshots (WebP), portrait, official App Store badges, and self-hosted fonts
  (Outfit, Lora, Inter; OFL licences included).

## Theme

The header control marked `( dark )` / `( light )` toggles the palette. The first
visit follows `prefers-color-scheme`. After a choice is made it is stored in
`localStorage` under the key `theme`. A small script in the document head applies
the theme before the first paint so the page does not flash.

## Run locally

    python3 -m http.server 8173

Then open http://localhost:8173.

## Deploy

Upload the folder contents to any static host (Cloudflare Pages needs no build command; output directory is the root).
