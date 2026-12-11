# Asset Picker

A searchable, multi-select asset browser: filter by name/kind/size, tick asset cards, then confirm from a footer that always shows the count.

## When to use

- Attaching generated assets to a message, post or flow with an explicit confirm step.
- Any selection task where the chosen set must be reviewable before committing.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `assets` | `AssetItem[]` | — | Candidates (see `asset-card`) |
| `selectedIds` / `defaultSelectedIds` | `string[]` | `[]` | Controlled or seed selection |
| `onSelectionChange` | `(ids) => void` | — | Fired on toggle / select-all |
| `onConfirm` | `(ids, assets) => void` | — | Footer confirm; disabled at zero selection |
| `onCancel` | `() => void` | — | Renders the cancel button only when given |
| `title` / `confirmLabel` / `cancelLabel` | `string` | `Select assets` / `Confirm` / `Cancel` | Copy |
| `searchPlaceholder` | `string` | `Search assets…` | Search field placeholder |

## Accessibility

- Search is a labelled `SearchInput` (Escape clears it); the filtered grid and counts update live regions politely.
- Confirm is disabled until at least one asset is selected — never a silent no-op.
- A no-match query shows a text empty state with a Clear filter action, not a blank panel.

## Motion

- Card and button transitions are eased (`--ease-snappy`) and collapse under `prefers-reduced-motion`.
- Filtered results enter once as a staged list (`s02-list-in`, ≤300ms total); the results region scrolls on its own (`overscroll-contain`, capped height) so the footer count and Confirm stay put at 390px.

## Do / don't

- Do wire `onConfirm` to close the surrounding dialog/sheet and hand the assets to the caller.
- Don't use as a static gallery — `asset-grid` has no search or confirm semantics.
