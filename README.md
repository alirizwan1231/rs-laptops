# RS Laptops

E-commerce + repair-services website for **RS Trader** (owner: Zeeshan),
Shop 27B, 2nd Floor, Hafeez Center, Gulberg III, Lahore, Pakistan.
WhatsApp/phone: 0311 4094634.

Live: https://rs-laptops.vercel.app

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS 3, lucide-react icons
- Deployed on Vercel (project `rs-laptops`)

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Structure

- `src/app/` — home, `/shop` (filtered catalog), `/product/[slug]`, `/repair`
- `src/components/` — Header, Footer, MobileBar, ProductCard, cart,
  ChatBot (RS Assistant), repairs data, Logo
- `src/lib/data.ts` — catalog helpers, search, spec parsing
- `src/lib/products.json` — full catalog (2,146 products: name, slug, price PKR,
  condition, brand, category, stock, image URL)
- `src/lib/details.json` — 33 products with full spec sheets and galleries

## Notes

- Orders go through WhatsApp (cart checkout builds a WhatsApp message).
- The chat assistant is rule-based and searches the live catalog in-browser.
- Product images are currently hotlinked; a full local copy of every image plus
  a database-import CSV lives in the owner's Google Drive data package.
- Planned: Supabase backend (products/orders tables, image storage, admin panel).
