# Registry manifest pipeline

How a Kumi component becomes an installable shadcn registry item. The
scripts live in `tooling/scripts/` for now and are run from the repo root
via the root `package.json` scripts — they resolve paths from
`process.cwd()`, so always invoke them from the root.

## Pipeline (in order)

1. **`tooling/scripts/build-registry.mjs`** (`npm run registry`, step 1)
   Scans `src/components/ui/*.tsx`, infers npm + registry dependencies from
   imports, and writes `registry.json` at the repo root (plus the base
   items: utils, icons, theme, motion, use-mobile, system02 tokens).

2. **`shadcn build`**
   Reads `registry.json` and emits one JSON file per item under
   `public/r/<name>.json`, served at `https://kumi.aethlon.xyz/r/<name>.json`.

3. **`tooling/scripts/build-llms.mjs`** (`npm run llms`)
   Builds `public/llms.txt` from `registry.json` so AI tools can discover
   every component (llmstxt.org convention). Must run after step 1.

4. **`tooling/scripts/build-mdx-docs.mjs`** (`npm run docs:mdx`)
   Generates MDX guides under `src/docs/mdx/` from `src/docs/catalog.ts`
   and the per-component demos. Independent of steps 1–3; hand-written
   guides over 1200 chars are never overwritten.

The full chain is the root `registry` script:

```bash
npm run registry
# = node tooling/scripts/build-registry.mjs && shadcn build
#   && node tooling/scripts/build-llms.mjs && node tooling/scripts/build-mdx-docs.mjs
```

## Consumers

```jsonc
// components.json
{
  "registries": {
    "@Kumi": "https://kumi.aethlon.xyz/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @kumi/button
```

`registryItemPath(name)` in `../index.ts` encodes the `/r/<name>.json`
convention for typed consumers.

## Stage notes

- Stage 1: this package is a shim (typed helpers only). The build scripts
  stay in `tooling/scripts/`; a later stage may move generation logic here.
- `registry.json`, `public/r/*`, and `public/llms.txt` are generated
  artifacts — do not hand-edit; re-run `npm run registry` instead.
