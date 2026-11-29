# StringArt — Handmade String Art Store

A Next.js 16 (App Router, Cache Components) + Tailwind CSS v4 storefront for handmade string art.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route | What it does |
| --- | --- |
| `/` | Hero slider, categories, custom-order banner, featured products, gallery, testimonials |
| `/shop` | All products — filter by `?category=`, search `?q=`, `?sort=`, `?sale=1` |
| `/categories` | All categories |
| `/product/[slug]` | Product detail with size + quantity, Buy Now, related items |
| `/custom-order` | Image upload / idea, style, size, thread & board pickers, live price |
| `/gallery` | Filterable masonry gallery with lightbox (keyboard ←/→/Esc) |
| `/cart`, `/checkout` | Cart with free-shipping meter; checkout with BD districts + COD/bKash/Nagad/Card |
| `/wishlist`, `/login`, `/track-order` | Saved items, demo account, demo order tracking |
| `/about`, `/contact`, `/faq`, `/shipping-policy`, `/returns`, `/privacy`, `/terms` | Content pages |

## Where things live

- `src/lib/designs.ts` — **procedural string-art engine.** Every product image is SVG generated from shapes: nails are placed around a shape and threads are drawn between nails (only threads that stay inside the shape are kept). Add a new design by adding an entry to `DESIGNS`.
- `src/components/StringArt.tsx` — renders a design on a wooden board (`animated` draws it thread by thread).
- `src/lib/products.ts` — categories, products, testimonials, gallery items. Edit here to change the catalog.
- `src/lib/store.ts` — cart / wishlist / user, saved to `localStorage`.
- `src/app/globals.css` — brand colours and fonts (`@theme`).

## Not yet connected (demo behaviour)

Orders, custom-order requests, contact messages, newsletter sign-ups and login are handled in the browser only — nothing is sent to a server. Hook these up to your backend / payment gateway before going live. To use real product photos, swap `<StringArt design=…>` for `next/image` in `ProductCard.tsx` and the product page.
