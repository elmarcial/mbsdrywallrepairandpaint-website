# MBS Drywall Repair & Paint

Static website for [mbsdrywallrepairandpaint.com](https://mbsdrywallrepairandpaint.com). Cloudflare Pages serves this folder as-is. There is no build step and no framework.

MBS Drywall Repair & Paint is a division of MBS Construction Group LLC, based in Egg Harbor Township, New Jersey. The owner is Jason Marcial.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` |
| `/gallery/` | `gallery/index.html` |
| `/services/` | `services/index.html` |
| `/privacy/` | `privacy/index.html` |
| (not found) | `404.html` |

## Shared files

- `assets/css/site.css` — layout and theme
- `assets/js/site.js` — menu, lightbox, estimate form, and the HIC line
- `assets/images/` — job photos, Jason’s portrait, and the service-area map
- `assets/fonts/` — Plus Jakarta Sans
- `favicon.png`, `favicon.ico`, `og-image.jpg`
- `sitemap.xml`, `robots.txt`
- `_redirects` — previous site paths (`/our-service`, `/privacy-policy`, `/priority-terms`)
- `_headers` — caching for `/assets/*`
- `IMAGES.md` — where each photo came from

## Estimate form

The form sends JSON to `https://mbs-cms-api.jasonmarcial95.workers.dev/api/leads`. It collects name, phone, email, town, and what needs fixing. It does not list prices.

## NJ HIC number

`window.MBS_HIC_REG` in `assets/js/site.js` is `""`. The footer shows “NJ HIC #…” only after that value is filled in.

## Phone

The only phone number on the site is (609) 908-4407.
