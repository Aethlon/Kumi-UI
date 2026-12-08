# src/components/ui — component conventions

286 flat component files live here, grouped **by category, not by
folder** (catalog → barrel → docs nav). Full architecture:
[`docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md).
Visual rules: [`AGENTS.md`](../../AGENTS.md) §1–6. If anything below
conflicts with those documents, they win.

## Naming conventions

File name = slug = registry item name = demo name
(`src/docs/demos/<slug>.tsx`) = catalog key
(`src/docs/catalog.ts`). Slugs are kebab-case. Common prefixes/suffixes:

| Pattern | Meaning | Examples |
|---|---|---|
| `agent-*` | Agent execution surface (plans, runs, handoffs, queues) | `agent-board`, `agent-run-timeline`, `agent-tree` |
| `ai-*` | AI answer / model output rendering | `ai-answer` |
| `*-card` | Bounded summary unit inside a stream/list | `agent-card`, `approval-card`, `metric-card`, `tool-result-card` |
| `*-panel` | Larger persistent surface/region | `agent-settings-panel`, `diagnostics-panel`, `comments-panel` |
| `prompt-*` | Prompt authoring/lifecycle | `prompt-composer`, `prompt-library`, `prompt-history` |
| `*-chart` / `*-viewer` / `*-meter` | Data rendering | `token-usage-chart`, `json-viewer`, `context-meter` |
| `data-*` / `*-table` | Dataset-shaped components | `data-table` |

Categories (canonical, from `catalog.ts`): Core · Forms · Navigation ·
Overlays · Data display · Conversation · Composer · Agents ·
Developer · Intelligence · Generative. The export lives under the
matching banner in [`src/lib/index.ts`](../../lib/index.ts).

## data-slot convention

Every component root carries `data-slot="<slug>"`
(e.g. `<div data-slot="button">`); meaningful sub-elements use
suffixed slots (`data-slot="button-label"` style) where the primitive
pattern establishes them. `data-slot` is the stable styling/test hook:
class names may change freely, slots may not. Base UI state hooks
(`data-open`, `data-closed`, `data-active`, `data-running`,
`aria-invalid`, …) ride alongside slots — don't repurpose them.

## Invariants (summary — see ARCHITECTURE.md)

- Tokens only: semantic/system tokens, never `--s02-*` primitives, hex,
  `bg-neutral-*`, or `dark:` classes.
- No `font-bold`; body is `font-normal`, data is `font-dotmatrix`,
  headings `font-semibold`, labels `text-micro`.
- Borderless + matte + opaque: no visible borders, no blur/glass, no
  colored tinted surfaces (destructive stays monochrome).
- Motion is eased tweens (`@/lib/motion` presets) — never springs.
- Icons: Phosphor (`@phosphor-icons/react` or `@/lib/icons` wrappers),
  always `weight="light"`.
- Focus rings never removed: `focus-visible:ring-3 ring-ring/50`.

## Accessibility requirements

- Visible focus ring on every interactive element — never stripped.
- Icon-only controls carry `aria-label`; icon-only decorative icons get
  `aria-hidden`.
- State (active, error, running) is never color alone — pair it with
  text, icon, or ARIA state (`aria-pressed`, `aria-invalid`, …).
- Form controls are labelled (`<label>` / `aria-labelledby`); invalid
  state uses `aria-invalid:` ring styling, not a border box.
- Keyboard behavior follows the Base UI primitive; where a component
  adds its own keys, document them in
  `src/docs/componentDocsData.ts` so the generated MDX guide shows a
  keyboard table.
- `prefers-reduced-motion` must keep working — don't add animation
  paths that bypass the global CSS collapse / `MotionConfig`.

## Adding a component

Component file → barrel export (`src/lib/index.ts`, in its category
group) → catalog entry (`src/docs/catalog.ts`) → demo
(`src/docs/demos/<slug>.tsx`) → showcase registration → test →
`npm run check && npm run build:lib && npm run registry`. Step-by-step:
[`docs/ARCHITECTURE.md` → "How to add a component"](../../docs/ARCHITECTURE.md).
Dependency rule: domain components (agents/conversation/composer/…)
may compose primitives; primitives never import domain components.
