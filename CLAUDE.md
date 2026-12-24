# Recipes

Static recipe site built with Astro 7 and Tailwind CSS 4 (via `@tailwindcss/vite`). No adapter, no UI framework, no test suite.

## Commands

- `npm run dev`: dev server
- `npm run build`: static build to `dist/` (36 pages as of the Astro 7 upgrade)
- `npm run preview`: serve `dist/`; in Astro 7 this runs as a background daemon, stop it with `npx astro preview stop`
- Type check: `npm i --no-save @astrojs/check typescript@6 && npx astro check` (not a saved dependency; `@astrojs/check` does not yet accept TypeScript 7)

Requires Node >= 22.23.4. `.nvmrc` pins the version for both local `nvm use` and Cloudflare builds; Cloudflare Pages v3 ignores `engines` in package.json, and a `NODE_VERSION` dashboard variable can override the file.

## Deployment

Cloudflare builds and deploys on every commit to `main`. The site is fully static (no adapter), so the build only needs the Node version above.

## Structure

- `src/content/recipe/*.md`: one Markdown file per recipe. Copy `.template.md` to start a new one. Files beginning with `.` or `_` are ignored by the loader.
- `src/content.config.ts`: the `recipe` collection (Content Layer `glob()` loader, Zod schema from `astro/zod`). The entry `id` is the filename slug and is used in `/recipe/[id]/` URLs.
- `status` frontmatter holds an emoji tag; `src/pages/tags/` builds pages from it.
- `src/palette.ts` holds the page colors. `EdgeStrips.astro` (first child of every `<body>`) tracks the gradient color at each screen edge for mobile Safari; the background must stay a vertical gradient on `body` so one color matches a whole edge.
- `getCollection()` order is not deterministic, so every list sorts explicitly (homepage by tag rank 🤩, 🤔, other tags, untagged, then `pubDate` desc; tag pages by `pubDate` desc; tags index by count desc).

## Gotchas

- Astro 7's Rust compiler does not repair invalid HTML. Keep `<script>` tags inside `<body>` and close every non-void tag.
- Client scripts in `.astro` files are TypeScript and are checked by `astro check`.
