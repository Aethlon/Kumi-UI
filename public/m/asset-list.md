# Asset List

Dense asset rows: checkbox, thumbnail, name, kind badge, and dotmatrix size / modified columns that collapse gracefully on small screens.

## When to use

- Scanning many assets where metadata density matters more than large thumbnails.
- File-library and attachment surfaces with selection.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `assets` | `AssetItem[]` | — | Assets to list (see `asset-card`) |
| `selectedIds` / `defaultSelectedIds` | `string[]` | `[]` | Controlled or seed selection; checkboxes render when selection is wired |
| `onSelectionChange` | `(ids) => void` | — | Fired on every toggle |
| `onPreview` / `onDownload` / `onDelete` | `(asset) => void` | — | Row icon actions |
| `title` | `string` | — | Optional header with live count badge |
| `emptyTitle` / `emptyDescription` | `string` | `No assets yet` | Empty-state copy |
| `size` | `sm \| default` | `default` | Row padding |

## Accessibility

- Rows are a real `<ul>`; each checkbox and action button is labelled with the asset name.
- Size/modified columns hide progressively below `md`/`lg` and fold into a dotmatrix sub-line on phones, so nothing overflows at 320px.
- Missing images fall back to a muted thumb with the kind glyph.

## Motion

- Rows enter once as a staged list (`s02-list-in`, ≤300ms total); row hover/focus-within is a colour tween (`--ease-snappy`), collapsed under `prefers-reduced-motion`. Checkboxes sit in 44px hit areas even though the glyph stays small.

## Do / don't

- Do supply `size` and `modified` — they are the reason to choose the list over the grid.
- Don't stretch row actions wider than three icon buttons; move secondary actions to `asset-card`.
