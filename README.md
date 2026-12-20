# Skill Vault

Skill Vault is a small online shop for digital PDF books and courses. This repository is a **static website** (plain HTML, CSS and JavaScript) hosted free on **GitHub Pages**. There is no backend and no build step.

**Live address (after you turn on GitHub Pages):** https://mrbrown098.github.io/skillvault/

---

## Files

| File | What it is |
|---|---|
| `index.html` | The page: sections, text, FAQ |
| `css/style.css` | Colors and layout (colors are variables at the top) |
| `js/main.js` | **Your numbers and products live here** (top of the file) |
| `js/scene.js` | The 3D hero scene (Three.js from a CDN) |
| `assets/` | Favicon, app icon, WhatsApp share image |
| `tools/qr.html` | Small page that makes a QR code of your website |

---

## What you must edit

### 1. Your JazzCash and SMS numbers: `js/main.js`
Open `js/main.js`. At the very top, find `CONFIG`:

```js
var CONFIG = {
  jazzcashNumber: "YOUR_JAZZCASH_NUMBER",
  smsNumber: "YOUR_SMS_NUMBER",
  currency: "Rs."
};
```
Replace `YOUR_JAZZCASH_NUMBER` and `YOUR_SMS_NUMBER`. For `smsNumber` use digits only, for example `03001234567`, so the Send SMS button works on every phone. The numbers appear automatically in the buy popup, the How to Buy section and the Contact section.

### 2. Product prices and descriptions: `js/main.js`
Right under `CONFIG` is the `PRODUCTS` list. Each product has `title`, `description` and `price` (a number only). The prices there are placeholders. Card 5 is the Trading bundle with the "Best Value" badge. Card 6 is the empty placeholder: change its text and price, then change `placeholder: true` to `placeholder: false` (or delete that line) to turn on its Buy button.

### 3. FAQ text: `index.html`
Search for `id="faq"`. Each question is one `<details>` block. Copy a block to add another.

### 4. Share link address (optional): `index.html`
The two lines with `og:url` and `og:image` near the top use `https://mrbrown098.github.io/skillvault/`. Change them only if your live address is different.

---

## Turn on GitHub Pages (from a phone)

1. Open **github.com** in your phone browser and sign in. If you see the mobile layout, tap the menu and choose **Desktop site** (in Chrome: the three dots, then *Desktop site*).
2. Open your repository **mrbrown098/skillvault**.
3. Tap **Settings** (the tab with a gear, you may need to scroll the tab bar sideways).
4. In the left menu, tap **Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Under **Branch**, choose **main** and the folder **/ (root)**, then tap **Save**.
7. Wait 1 to 3 minutes and refresh the Pages screen. A green box says **Your site is live at ...**. Tap the link.

Whenever you change a file and commit it, the site updates by itself in about a minute.

### Editing a file on your phone
Open the file in the repository, tap the pencil icon, change the text, tap **Commit changes**, then **Commit** again. Be careful to keep the quotes `"` and commas `,` exactly as they are.

---

## Privacy and security (important)

**Never upload the PDF files to this repository.** A public repository shows every file inside it to the whole world, and anyone could download your books for free.

- The PDFs stay in your **Google Drive**.
- After a customer pays, share the file **manually** with that customer's Gmail address (Drive: Share, add the Gmail, set to *Viewer*). Turn off "Editors can share" if you want to limit forwarding.
- Never set a Drive file to "Anyone with the link" for paid products.
- This website only contains images, text and prices.
- Your JazzCash and SMS numbers are visible to visitors on purpose. Never put passwords, PINs or banking details in any file here.

---

## Make a QR code for your website

Once the site is live you can make a printable QR code. Two easy ways:

**Option A: use the built-in tool (works on a phone)**
1. Open `https://mrbrown098.github.io/skillvault/tools/qr.html`
2. Check that the address in the box is your live address, then tap **Make QR**.
3. Tap **Download PNG**. The image is 600 x 600 pixels with strong error correction, good for printing.

**Option B: use any free QR website**
Search for a free "QR code generator", choose **URL / Website**, paste your live address and download the image.

**Printing tips:** print at least 3 x 3 cm, use dark code on a white background, leave a white border around it, and test it with a phone camera before printing many copies.

---

## About the 3D scene and performance

- The 3D hero uses Three.js loaded from a CDN **after** the page is ready, so text and products appear first.
- If the CDN cannot load, WebGL is missing, or anything fails, the hero shows a gradient background and the rest of the site works normally.
- Weak phones get fewer 3D objects and particles. If the phone is slow or the visitor has Data Saver or a 2G connection, the 3D part is skipped.
- The animation pauses when the tab is hidden or the hero is off screen, and it is turned into a still image when the device asks for reduced motion.

## Testing locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.
