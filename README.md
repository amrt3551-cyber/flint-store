# FLINT — streetwear storefront

![FLINT home page](docs/home.jpg)

A complete hoodies / denim / jackets storefront where every colourway has its own photograph:
picking a colour swaps the photo itself, not just the swatch. Orders are sent through WhatsApp —
there is no online payment and no backend.

**Live:** https://flint-store-apq-d89.pages.dev

![Shop](docs/shop.jpg)

## What is in it

- **Home** — hero with a live colour switcher, marquee, new arrivals, category tiles, colour story, lookbook, brand story, newsletter.
- **Shop** — category chips, size / colour / price filters, search, sort, active filter chips.
- **Product** — gallery with thumbnails, colour switcher, sizes, quantity, wishlist, quick view, fabric and fit accordions.
- **Size guide** — interactive: cm/in toggle, garment measurements per size, a height + weight finder that recommends a size, and the model reference line.
- **Bag and checkout** — drawer plus cart page, free-shipping progress, then a form that builds a prefilled `wa.me` order message with every item, size, colour and the total.
- **Admin** (`/admin`) — products with inline price and stock editing, orders from real checkouts, settings for brand name, WhatsApp number and shipping rules. Browser localStorage only.
- **Pages** — lookbook, wishlist, FAQ, shipping and returns, privacy, terms, contact, 404.

![Product](docs/product.jpg)

## Stack

React 18 · TypeScript · Vite 5 · React Router 6. No UI framework and no CSS framework: one
hand-written stylesheet with design tokens (`src/styles.css`). Fonts are self-hosted in
`public/fonts`. Light theme only.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npx vite build     # production build into dist/
npm run preview    # serve the built site
npm run typecheck  # optional TypeScript check
```

## Deploy

Static single-page app, `dist/` is the deployable folder.

```bash
npx vite build
npx wrangler pages deploy dist --project-name flint-store-apq
```

Cloudflare Pages serves `index.html` for unknown routes, so deep links such as `/shop` work
without extra config.

## Configure

Everything the store says about itself lives in **`src/config.ts`**: brand name and wordmark,
tagline, WhatsApp number (digits only, international format), email, address, hours, social links,
flat shipping rate, free-shipping threshold and announcement bar lines. Products, prices, colours,
sizes and the size table are in **`src/data/products.ts`**.

Product photos are in `public/img/p/` — one WebP per colourway plus a 440 px `-sm` copy used by
cards and thumbnails. `src/data/imgWidths.ts` holds each file's pixel width so the browser picks the
right size from `srcSet`; update it if you replace the files.

## Notes

- **Demo brand.** FLINT is fictional. Prices, stock and the address are placeholders.
- **No payment and no backend.** Checkout opens WhatsApp with the order written out. Cart, wishlist, orders and admin edits are per-browser localStorage, so they do not sync across devices.
- **No admin login.** `/admin` is a local demo with no authentication: it only reads and writes the visitor's own browser storage, so a public visitor sees an empty admin, never your orders.
- **WhatsApp number.** `config.whatsapp` is a placeholder — set it before taking real orders.
- **Photography.** The product shots are supplied studio images used as placeholders; some garments carry printing from the source samples, so re-shoot the real pieces before selling.
