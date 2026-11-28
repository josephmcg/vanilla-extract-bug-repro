# vanilla-extract: stale CSS in Astro dev after editing a `.css.ts` dependency

Minimal reproduction for `@vanilla-extract/vite-plugin` 5.2.6 with Astro 7.4.4 (Vite 8.3.5), using pnpm 12.14.0.

`src/styles/global.css.ts` imports `src/styles/tokens.css.ts`. `tokens.css.ts` emits no CSS of its
own; it only exports a value that `global.css.ts` uses.

## Steps

1. `pnpm install`
2. `pnpm dev` and open the page. The background is red.
3. In `src/styles/tokens.css.ts`, change `rgb(255, 0, 0)` to `rgb(0, 0, 255)` and save.

## Expected

The background turns blue (after a reload at most).

## Actual

It stays red, even after a full reload, until the dev server restarts or `global.css.ts` itself is
saved.

The same files in a plain Vite app (no SSR) update correctly.
