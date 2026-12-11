# Asset Grid

A responsive grid of `AssetCard`s with a selection-count header, select-all and clear.

## When to use

- Browsing a library of generated or uploaded assets at card scale.
- Anywhere a count of chosen assets must stay visible while selecting.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `assets` | `AssetItem[]` | — | Assets to render (see `asset-card`) |
| `selectedIds` / `defaultSelectedIds` | `string[]` | `[]` | Controlled or seed selection |
| `onSelectionChange` | `(ids) => void` | — | Fired on every toggle, select-all and clear |
| `onPreview` / `onDownload` / `onDelete` | `(asset) => void` | — | Forwarded to each card |
| `title` | `string` | — | Optional header title |
| `emptyTitle` / `emptyDescription` | `string` | `No assets yet` | Empty-state copy |
| `size` | `sm \| default \| lg` | `default` | Column density (2 → 3/4 → 5 across breakpoints) |

## Accessibility

- The count badge is `aria-live="polite"`, so selection changes announce without moving focus.
- Select-all / Clear are real buttons with visible focus rings; each card keeps its labelled checkbox and actions.
- Empty state is plain text beside an icon, never conveyed by colour alone.

## Motion

- Cards enter once as a staged list (`s02-list-in`, ≤300ms total stagger) and hover lift/reveal uses eased `--ease-snappy` tweens, collapsed under `prefers-reduced-motion`. The empty state pops in with the same eased tween.

## Do / don't

- Do keep `assets` stable and control `selectedIds` when a parent (e.g. a picker footer) also needs the count.
- Don't nest grids inside cards — the grid owns its own surface rhythm.
