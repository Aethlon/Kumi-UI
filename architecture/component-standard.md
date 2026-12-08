# Component standard

The folder contract for every component in `packages/ui/` (and, by
composition, every block in `packages/blocks/`). One component per folder.
Folder name, `registry.json` name, and public export name use the same slug.

## Folder contract

```
packages/ui/<slug>/
  <slug>.tsx            implementation (imports foundations only)
  <slug>.variants.ts    cva variant definitions, exported types for variants
  <slug>.types.ts       public props/types; no implementation, no JSX
  <slug>.test.tsx       unit + a11y tests (see testing-standard.md)
  registry.json         metadata (schema below) — required, validated in CI
  index.ts              public barrel for this folder only
  examples/*.tsx        at least default + one edge case (disabled/empty/loading)
  docs/<slug>.mdx       install, usage, API, variants, a11y, do/don't
```

| File | Contents | Rules |
| --- | --- | --- |
| `<slug>.tsx` | Component function(s) for this slug | Semantic/system tokens only; icons via `icons`; no `apps/` imports |
| `<slug>.variants.ts` | `cva` variants + `VariantProps` re-use | Single source of variant class strings; no duplicated class lists in `.tsx` |
| `<slug>.types.ts` | Props, data types, exported interfaces | Strict TS; no `any` on public API |
| `<slug>.test.tsx` | Vitest + RTL tests, axe check | Naming per [testing-standard.md](./testing-standard.md) |
| `registry.json` | Metadata below | Must validate; name must equal folder slug |
| `index.ts` | Re-export component, types, variant props | No default-export-only files; no cross-folder re-exports |
| `examples/*.tsx` | Runnable consumer examples | compile against public API only; become doc snippets/fixtures |
| `docs/<slug>.mdx` | Consumer documentation | Documents keyboard/aria behavior it claims in `capabilities` |

## Metadata schema (`registry.json`)

```json
{
  "name": "button",
  "title": "Button",
  "description": "Triggers an action on click. One line, consumer-facing.",
  "category": "actions",
  "version": "0.1.0",
  "status": "stable",
  "tags": ["button", "action", "form"],
  "dependencies": ["@base-ui/react"],
  "registryDependencies": ["@kumi/utils"],
  "capabilities": {
    "ssr": true,
    "darkMode": true,
    "keyboardNavigation": true,
    "responsive": true,
    "reducedMotion": true
  },
  "variants": { "variant": ["default", "ghost"], "size": ["sm", "default", "lg"] }
}
```

| Field | Type | Rule |
| --- | --- | --- |
| `name` | string | kebab-case slug; must equal folder name |
| `title` | string | Human title case |
| `description` | string | One sentence, consumer-facing |
| `category` | string | One controlled category (canonical list in `docs/ARCHITECTURE.md` Category union) |
| `version` | semver string | Synced with package version on release (see release-process.md) |
| `status` | enum | `stable` \| `beta` \| `experimental` \| `deprecated` |
| `tags` | string[] | lowercase kebab-case, deduplicated |
| `dependencies` | string[] | external npm deps only |
| `registryDependencies` | string[] | `@kumi/<slug>` items this component needs at consumer site |
| `capabilities.ssr` | boolean | Renders server-side without browser-only APIs at module/render time |
| `capabilities.darkMode` | boolean | Correct in dark and `.light` via tokens only |
| `capabilities.keyboardNavigation` | boolean | Full keyboard contract in accessibility.md implemented |
| `capabilities.responsive` | boolean | Usable at 320px and desktop widths |
| `capabilities.reducedMotion` | boolean | Honors `prefers-reduced-motion` |
| `variants` | object | Variant group → allowed values, mirroring `<slug>.variants.ts` |

A `capabilities.*` flag is `true` only with evidence (test or manual
checklist entry). When in doubt, `false`.

## Definition of done

- [ ] 1. Folder complete: all files in the contract exist; `examples/` and `docs/` are non-empty.
- [ ] 2. Implementation uses semantic/system tokens only — no hex, no primitives, no palette utilities, no `dark:`.
- [ ] 3. Public types live in `<slug>.types.ts`, are strict, and are exported via `index.ts`.
- [ ] 4. All variants are defined once in `<slug>.variants.ts` (cva); no ad-hoc duplicated class strings.
- [ ] 5. `registry.json` validates against the schema; `name` equals the folder slug.
- [ ] 6. `registryDependencies` lists every `@kumi/*` item the consumer site needs; none are assumed transitive.
- [ ] 7. `index.ts` exports the component, its types, and variant props — nothing from other folders.
- [ ] 8. At least two examples: default usage plus one edge case (disabled, empty, loading, or error).
- [ ] 9. `docs/<slug>.mdx` covers install, usage, API table, variants, a11y behavior, and do/don't.
- [ ] 10. `<slug>.test.tsx` covers render, variants, and interaction; keyboard behavior where applicable.
- [ ] 11. axe-core passes with zero violations; focus-visible ring present and never removed.
- [ ] 12. Keyboard contract (accessibility.md) implemented and tested, or marked `false` with a docs note.
- [ ] 13. Works in dark and light, at 320px and desktop, with reduced motion.
- [ ] 14. `capabilities` flags match the evidence above — no unearned `true`.
- [ ] 15. Typecheck, lint, tests, and library/registry builds pass; changeset added if public API changed.
