# LuxeAffiliate

[![CI](https://github.com/earthhereonlt-design/luxe/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/earthhereonlt-design/luxe/actions/workflows/ci.yml)

LuxeAffiliate is a storefront prototype for affiliate publishers. It gives creators a place to curate product recommendations, publish individual product pages, and send readers to retailers through affiliate links. A browser-local preview lets contributors explore the catalog before connecting a database.

## Features

- Browse the storefront, search products by name or category, and open product detail pages with outbound affiliate links.
- Add, edit, and remove catalog entries from the admin dashboard.
- Use Gemini to draft product descriptions, feature lists, tags, and SEO metadata from a product name and affiliate URL. Review the generated copy before saving it.
- Try the sample catalog with browser storage, or connect a Supabase `products` table to share the catalog across browsers.

## Run locally

Use Node.js 22.12 or later and npm.

```bash
git clone https://github.com/earthhereonlt-design/luxe.git
cd luxe
npm ci
npm run dev
```

To enable Gemini or connect Supabase, copy [`.env.example`](.env.example) to `.env.local` and set the appropriate values. In PowerShell, run `Copy-Item .env.example .env.local`. The local catalog and manual product forms work with an empty environment.

Open [http://localhost:3000](http://localhost:3000). Visit `/shop` to browse the catalog. Leave both Supabase variables unset to use sample data and keep catalog changes in the current browser. Open a product to see its detail page and retailer link. The sample catalog runs without a Supabase account.

## Configuration

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Optional. Set a valid key to enable AI-assisted copy. |
| `VITE_SUPABASE_URL` | Supabase project URL for a shared catalog. |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key. Set it together with the project URL. |
| `PORT` | Optional Express port. Defaults to `3000`. |

For a shared catalog, create a `products` table that matches the fields in [`src/types.ts`](src/types.ts) and the queries in [`src/lib/store.ts`](src/lib/store.ts). The current admin sign-in is for demos. Before connecting a public deployment to a shared catalog, add real authentication and enforce write permissions through Supabase row-level security. Vite includes the Gemini key in the browser bundle when configured. Move generation behind a server endpoint before publishing an AI-enabled build.

## Development

The app uses React, TypeScript, Vite, Tailwind CSS, and Express. [Storefront and admin pages](src/pages) use [catalog storage and Gemini helpers](src/lib).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Express with Vite middleware and hot reloading. |
| `npm run build` | Build the frontend into `dist/`. |
| `npm start` | Serve the built app with Express when `NODE_ENV=production`. |
| `npm run lint` | Run the TypeScript check. |
| `node --test test/productForm.test.ts` | Check manual product entry and edit validation. |

[GitHub Actions](https://github.com/earthhereonlt-design/luxe/actions/workflows/ci.yml) checks TypeScript and catalog forms, builds the app, checks that `/api/health` returns `ok`, and verifies that `/shop` serves the built frontend.

## Contributing

Open a [GitHub issue](https://github.com/earthhereonlt-design/luxe/issues) with reproduction steps or a description of the improvement. For a pull request, describe what changed and how you checked it. Helpful starting points include adding catalog tests, replacing the demo sign-in, and documenting the Supabase schema in a migration.

## License

Some source files carry an Apache-2.0 SPDX identifier. The repository currently has no root `LICENSE` file clarifying terms for the project as a whole.
