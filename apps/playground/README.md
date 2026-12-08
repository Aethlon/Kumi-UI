# @kumi/playground

A small, working component playground for kumi. UI. A header, a left rail of
six core components, and a demo area that renders real states of the selected
component. It imports straight from the workspace TypeScript sources (no build
step for the packages) and uses the same token pipeline as the library.

## Run

From the **repo root** (the `vite` binary lives in the root `node_modules`):

```bash
npx vite --config apps/playground/vite.config.ts
```

Then open http://localhost:5173/ (or the port Vite prints).

Build a static bundle:

```bash
npx vite build --config apps/playground/vite.config.ts
```

## What it is

- `index.html` — Vite entry, dark background applied inline.
- `vite.config.ts` — standalone config: React + Tailwind plugins, `publicDir:
  false`, and aliases that map `@`, `@kumi/ui`, `@kumi/ui/*`, `@kumi/utils`,
  `@kumi/icons`, and `@kumi/hooks` to their workspace sources.
- `src/main.tsx` — mounts React 19 inside `ThemeProvider` (dark default).
- `src/index.css` — Tailwind import, `@source` globs for the UI package and
  local files, then the `@kumi/tokens` entry (tokens are the only colors).
- `src/App.tsx` — the playground shell and demos.

## Intended demos

| Component | States shown |
|---|---|
| Button | default, secondary, outline, ghost, destructive, link, disabled |
| Badge | default, secondary, outline, destructive, ghost, link |
| Input | empty, filled, disabled |
| Switch | on/off toggle, small checked, disabled |
| Progress | 35%, 72%, 100% with label + value |
| Tooltip | four sides (top, right, bottom, left) |

Styling is tokens-only (`bg-background`, `text-foreground`, `border-border/40`,
`text-muted-foreground`, `bg-card`) — no palette utilities, no bold weight.