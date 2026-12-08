# Recipes

Static recipe site built with Astro 7 and Tailwind CSS 4 (via `@tailwindcss/vite`). No adapter, no UI framework, no test suite.

## Commands

- `npm run dev`: dev server
- `npm run build`: static build to `dist/` (36 pages as of the Astro 7 upgrade)
- `npm run preview`: serve `dist/`; in Astro 7 this runs as a background daemon, stop it with `npx astro preview stop`
- Type check: `npm i --no-save @astrojs/check typescript@6 && npx astro check` (not a saved dependency; `@astrojs/check` does not yet accept TypeScript 7)

Requires Node >= 22.23.4 (see `engines` in package.json).

## Structure

- `src/content/recipe/*.md`: one Markdown file per recipe. Copy `.template.md` to start a new one. Files beginning with `.` or `_` are ignored by the loader.
- `src/content.config.ts`: the `recipe` collection (Content Layer `glob()` loader, Zod schema from `astro/zod`). The entry `id` is the filename slug and is used in `/recipe/[id]/` URLs.
- `status` frontmatter holds an emoji tag; `src/pages/tags/` builds pages from it.
- `getCollection()` order is not deterministic, so every list sorts explicitly (recipes by `pubDate` desc, tags by count desc).

## Gotchas

- Astro 7's Rust compiler does not repair invalid HTML. Keep `<script>` tags inside `<body>` and close every non-void tag.
- Client scripts in `.astro` files are TypeScript and are checked by `astro check`.
