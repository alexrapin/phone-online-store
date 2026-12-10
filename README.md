# Nice Gadgets

An online store of Apple phones, tablets and accessories, built with Next.js 16 and React 19 and exported as a static site for GitHub Pages.

**Live demo:** https://alexrapin.github.io/phone-online-store/

## Features

- **Home page**: hero slider, "Brand new models" and "Hot prices" carousels, categories with model counts.
- **Catalogs** for phones, tablets and accessories: sorting (newest, alphabetical, cheapest), 4 / 8 / 16 / all items per page, pagination and debounced search. All of it lives in the URL (`?sort=Cheapest&perPage=8&page=2&query=pro`), so any view can be shared by link.
- **Product pages** for all 194 products: swipeable gallery, colour and capacity switchers, price with discount, tech specs, description, "You may also like" carousel, breadcrumbs and a Back button.
- **Cart**: change quantity, remove items, total price and item count, checkout dialog (it's a demo, so no payment is taken).
- **Favourites** with search.
- Cart and favourites are kept in `localStorage` and stay after a reload.
- 404 page, a "product not found" state, empty cart and favourites states, loading skeletons.
- Light and dark theme (follows the system setting), responsive from 320px to wide screens, animations that respect `prefers-reduced-motion`.
- Accessibility: semantic markup, keyboard-friendly menu, sliders and gallery, visible focus, labels on icon buttons, skip link.
- SEO: unique title and description per page, Open Graph tags, canonical URLs, `sitemap.xml` and `robots.txt`.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, static export) and React 19
- TypeScript
- SCSS modules, design tokens as CSS custom properties
- `next/font` with the Manrope font
- No UI or slider libraries: carousels use CSS scroll-snap
- ESLint and Prettier
- GitHub Actions deploys to GitHub Pages

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command               | What it does                                                    |
| --------------------- | --------------------------------------------------------------- |
| `npm run dev`         | Start the dev server                                            |
| `npm run build`       | Build the static site into `out/`, served from `/`              |
| `npm run build:pages` | Build for GitHub Pages, served from `/phone-online-store/`      |
| `npm start`           | Serve `out/` locally (after `npm run build`)                    |
| `npm run typecheck`   | Generate route types and run the TypeScript compiler            |
| `npm run lint`        | Run ESLint                                                      |
| `npm run format`      | Format the source code with Prettier                            |

## Project structure

```
src/
  app/          routes: home, [category], [category]/[productId], cart, favourites,
                404, sitemap.ts, robots.ts
  components/   one folder per component: Name.tsx + Name.module.scss
  data/         product data (JSON), read at build time
  lib/          data access, catalog logic, utilities
  styles/       Sass variables and mixins
  types/        shared TypeScript types
public/img/     product photos
```

Pages are server components rendered at build time. Only the interactive parts (cart and favourites state, catalog controls, sliders, gallery, menu) are client components.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which type-checks, lints, runs `npm run build:pages` and publishes `out/` to GitHub Pages.
