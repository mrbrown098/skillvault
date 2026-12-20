# Skill Vault

**Complete skill bundles in PDF for students and professionals.**

Skill Vault is a lightweight storefront for digital learning bundles: graphic designing, video editing, MS Office, accounting, ethical hacking, computer basics, mobile software, machine learning, trading and more. Each course bundle packages **8-10 focused PDFs** on a single topic.

The site is a fully static web application (HTML, CSS, vanilla JavaScript). It needs no server, no database and no build step, and it is hosted for free on GitHub Pages.

**Live site:** https://mrbrown098.github.io/skillvault/

---

## Table of contents

1. [Features](#features)
2. [Project structure](#project-structure)
3. [Configuration](#configuration)
4. [Deployment](#deployment)
5. [Order and delivery workflow](#order-and-delivery-workflow)
6. [Security and privacy](#security-and-privacy)
7. [Search visibility (SEO)](#search-visibility-seo)
8. [QR code](#qr-code)
9. [Performance and resilience](#performance-and-resilience)
10. [Local development](#local-development)

---

## Features

- **Goal-based navigation.** Visitors start from the problem they want to solve and land on the right bundles.
- **Product catalogue with category filters,** generated from a single data array.
- **Manual order flow.** A purchase popup shows price, JazzCash and SMS numbers, one-tap copy buttons and a pre-filled SMS.
- **3D hero scene** (Three.js) that reacts to mouse, touch and device tilt.
- **Mobile first,** tested at 360 px width, with scroll animations and glass-style UI.
- **Search-engine ready:** meta tags, Open Graph, structured data, sitemap and robots.txt.
- **Resilient by design:** the site works fully without the 3D scene, without JavaScript-heavy features, and on slow connections.

## Project structure

```
skillvault/
├── index.html          Page markup and copy
├── css/style.css       Design system and layout (colours are CSS variables)
├── js/
│   ├── main.js         Configuration, products, filters, order popup
│   └── scene.js        3D hero scene (loads Three.js from a CDN)
├── assets/             Favicon, app icon, social sharing image
├── tools/qr.html       QR code generator for the live address
├── 404.html            Custom not-found page
├── robots.txt          Crawler rules
└── sitemap.xml         Sitemap for search engines
```

## Configuration

All business details live at the top of **`js/main.js`**.

| What | Where | Current value |
|---|---|---|
| JazzCash number | `CONFIG.jazzcashNumber` | `+923207408573` |
| SMS number | `CONFIG.smsNumber` | `+923207408573` |
| Currency label | `CONFIG.currency` | `Rs.` |
| Live site address | `CONFIG.siteUrl` | `https://mrbrown098.github.io/skillvault/` |
| Product names, descriptions, bullet points | `PRODUCTS[].title / description / includes` | see file |
| Bundle size text | `PRODUCTS[].pdfs` | `8-10 PDFs` (blank shows "PDF bundle") |
| **Prices** | `PRODUCTS[].price` | **placeholders, set your own** |
| Filter categories | `CATEGORIES` | see file |

Other places to review:

- **FAQ:** the `#faq` section in `index.html`.
- **Site address:** if the live URL changes, update `og:url`, `og:image` and `canonical` in `index.html`, plus `robots.txt` and `sitemap.xml`.
- **Bullet points** on each product card should always match what is actually inside the PDFs.

To add a product, copy any block in the `PRODUCTS` array, change its values and save. Set `placeholder: true` to show a "coming soon" card.

## Deployment

The repository is deployed with **GitHub Pages**.

1. Open the repository on GitHub and go to **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Select branch **main** and folder **/ (root)**, then **Save**.
4. After one to three minutes the live address appears at the top of the same page.

Every commit to `main` redeploys the site automatically.

> **Working from a phone?** In your mobile browser choose *Desktop site*, then follow the same steps. Files can be edited directly on GitHub with the pencil icon, followed by **Commit changes**.

## Order and delivery workflow

Payments are handled manually, with no payment gateway or customer data stored on the site.

1. The customer taps **Buy now** on a bundle.
2. The popup shows the price, the JazzCash number and the SMS number.
3. The customer pays by JazzCash and sends an SMS (pre-filled) with the bundle name, transaction ID and Gmail address.
4. After verifying the payment, share the Google Drive folder with that Gmail address as **Viewer**.

## Security and privacy

**Never commit PDF files to this repository.** A public repository exposes every file in it to anyone on the internet.

- PDFs stay in Google Drive and are shared individually with each paying customer's Gmail.
- Do not use "Anyone with the link" on paid files.
- Consider disabling "Editors can change permissions and share" on shared folders.
- The website only contains text, images and prices. The JazzCash and SMS numbers are public by design. Never add passwords, PINs or other private data to any file.

## Search visibility (SEO)

The site is prepared to be discovered organically:

- Descriptive title, meta description and keywords, plus a canonical URL.
- Open Graph and Twitter card tags for clean WhatsApp and social previews (`assets/og-image.png`).
- JSON-LD structured data for the organisation and every product, generated from the `PRODUCTS` array.
- `sitemap.xml` and `robots.txt`.

Recommended one-time step: add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://mrbrown098.github.io/skillvault/sitemap.xml` so Google indexes it faster.

## QR code

After the site is live:

1. Open `https://mrbrown098.github.io/skillvault/tools/qr.html`.
2. Confirm the address and tap **Make QR**, then **Download PNG** (600 x 600 px, high error correction).

Printing guidance: at least 3 x 3 cm, dark code on a white background, keep a white margin around it and test with a phone camera before printing in bulk. Any free QR generator also works.

## Performance and resilience

- Three.js is loaded only after the page has finished loading, so content appears first.
- If the CDN, WebGL or the 3D scene fails, the hero falls back to a CSS gradient and all other features keep working.
- Low-end devices get fewer 3D objects and particles. Slow (2G) connections and Data Saver users skip the 3D scene entirely.
- The animation pauses when the tab is hidden or the hero is off-screen, and honours the `prefers-reduced-motion` setting.

## Local development

No installation is required. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## License

See [LICENSE](LICENSE).
