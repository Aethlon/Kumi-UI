# Registry & distribution

The library ships two ways: an npm package (compiled bundle) and a shadcn
registry (copy-in source). This document covers both.

## How the registry works

```
src/components/ui/*.tsx ──scan──▶ registry.json ──shadcn build──▶ public/r/*.json
```

- [`scripts/build-registry.mjs`](../scripts/build-registry.mjs) scans every
  component, infers npm dependencies and `registryDependencies` from its
  imports, and writes `registry.json`.
- `npx shadcn build` validates the registry and emits one JSON file per item
  into `public/r/`.
- `npm run registry` does both steps.

Base items (shared by components):

| Item | Type | What it is |
|---|---|---|
| `utils` | `registry:lib` | `cn()` |
| `icons` | `registry:lib` | Hugeicons wrappers |
| `theme` | `registry:lib` | `ThemeProvider` / `useTheme` |
| `motion` | `registry:lib` | Eased tween presets |
| `use-mobile` | `registry:hook` | Sidebar breakpoint hook |
| `system02` | `registry:file` | Token layer + motion utilities |

Component items automatically depend on the base items they import, and on
each other (for example `dialog` depends on `button`).

## Consuming the registry

In the consumer's `components.json`:

```json
{
  "registries": {
    "@Kumi": "https://aethlon.github.io/Kumi-UI/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @kumi/system02
npx shadcn@latest add @kumi/button
```

`system02` writes `src/styles/system02.css`. Import it from the Tailwind entry:

```css
@import "tailwindcss";
@import "./styles/system02.css";
```

Fonts are not shipped with the registry item. Add the three faces yourself
(Google Fonts or self-hosted):

```css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@300..700&family=Instrument+Serif:ital@0;1&family=Geist+Mono:wght@400..600&display=swap");
```

## npm package

```bash
npm run build:lib   # dist/index.js + dist/index.css + .d.ts
npm pack            # inspect the tarball before publishing
npm publish         # runs prepublishOnly: check + build:lib
```

The package exports:

- `@kumi/ui` → compiled ESM + types
- `@kumi/ui/styles.css` → full token and component CSS

Only `dist/` is published (`files` in package.json).

## Deploying the registry

The registry is static JSON, ideal for GitHub Pages. The included workflow
[`.github/workflows/registry.yml`](../.github/workflows/registry.yml) builds
the registry and deploys `public/` on every push to `main`.

The URL in `components.json`, `registry.json` and this document uses the
placeholder `https://aethlon.github.io/Kumi-UI`. Update all three when the
real domain is known.

## Adding a component to both channels

1. Create `src/components/ui/<slug>.tsx`.
2. Export it from `src/lib/index.ts`.
3. Add a demo at `src/docs/demos/<slug>.tsx` (auto-appears in the viewer).
4. Add title, description and category in `src/docs/catalog.ts`.
5. `npm run registry` and commit the regenerated JSON.
6. `npm run check && npm run build:lib`.
7. Bump the version, add a changelog entry, publish.

## Versioning

The registry has no version field; consumers get whatever is deployed. The npm
package follows semver. Keep both in sync by tagging the same commit that is
deployed to Pages.

## llms.txt

`public/llms.txt` is an [llmstxt.org](https://llmstxt.org)-style index so AI
tools can discover every registry item, its description, registry URL and
install command. It is generated from `registry.json` by
`scripts/build-llms.mjs` and regenerated as the last step of
`npm run registry` (or standalone via `npm run llms`). Once deployed to Pages
it is available at `https://aethlon.github.io/Kumi-UI/llms.txt`.
