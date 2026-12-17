# MAISON BREW — digital flagship concept

A Next.js App Router / React / TypeScript / Tailwind CSS v4 concept site for a premium specialty coffee brand.

## Run locally

1. Install Node.js 20.9+.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.
4. Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.

## Routes

- `/` — brand homepage
- `/shop` — searchable, filterable and sortable concept coffee catalogue
- `/coffee/[slug]` — product detail pages
- `/craft` — roasting and brewing philosophy
- `/story` — brand philosophy
- `/journal` and `/journal/[slug]` — editorial landing page and articles
- `/subscription` — selectable concept plans and delivery frequencies
- `/cart` — persistent client-side cart and checkout demonstration

## Concept and integration notes

All products, origins, tasting notes, prices, publication dates and brand narratives are fictional concept content. The cart uses browser local storage. Checkout, recurring billing, newsletter delivery, fulfilment and payment processing are not connected. Newsletter input is validated locally and is not transmitted or stored. Replace the `.example` metadata base and sitemap URL with the production domain before launch.

Photography uses remote Unsplash image URLs; provide a production image pipeline and verify image licensing/availability before commercial launch.
