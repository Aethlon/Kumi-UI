# Branch Panel

Branch list with the current branch marked and ahead/behind counts in dotmatrix type. Use it in agent run surfaces and repository toolbars where the active branch matters.

## Installation

```bash
npx shadcn@latest add @kumi/branch-panel
```

## Usage

```tsx
import { BranchPanel } from "@kumi/ui/branch-panel"

<BranchPanel
  branches={[{ id: "main", name: "main", current: true, ahead: 2, behind: 0 }]}
  onSelect={(branch) => console.log(branch.name)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `branches` | `BranchPanelBranch[]` | — | Branches with `id`, `name`, optional `current`, `ahead`, `behind`, `upstream`, `updatedAt` |
| `title` | string | `"Branches"` | Panel heading |
| `selectedId` / `defaultSelectedId` | string | current branch | Controlled or initial selection |
| `onSelect` | `(branch) => void` | — | Fires when a branch row is activated |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` (matte card with hairline) or `plain` (muted well for embedding).
- `density`: `compact` tightens padding in dense sidebars.

## Accessibility

- Branch rows are real `<button>` elements with `aria-pressed`; reachable by `Tab`, activatable with `Enter`/`Space`, with a visible `focus-visible` ring.
- The selected branch summary uses `aria-live="polite"`.
- Ahead/behind glyphs are supplementary; counts are also spelled out in the summary line.

## Motion

- Rows keep a 200 ms `--ease-snappy` hover/selected transition with `active:scale-[0.99]`, a brand dot that scales on the active row, and 44px touch targets on mobile.
- The summary line re-pops when the selection changes; the list enters with one stagger.
- The current branch is marked with a brand dot plus the printed `current` badge; selection is `aria-pressed`, never color alone.
- `prefers-reduced-motion` collapses entrances globally.

## Do / Don't

- Do pass stable `id` values and mark exactly one branch `current`.
- Don't use it for agent execution lanes — use `agent-branches` for fork/join graphs.

## Related

- [`diff-viewer-pro`](#/docs/diff-viewer-pro) — Structured diff lines with gutters
- [`pr-card`](#/docs/pr-card) — Pull request summary card
