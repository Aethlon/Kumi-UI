# Generated Table Card

An AI table result card: an AI badge and source note in the header, the result in the shipped `Table` primitives, and a footer with the row count, a **Copy TSV** button, and a **Regenerate** button that cycles datasets. Wide tables scroll inside the card's own container — the page never overflows, including at 390px.

## When to use

- Use it when a generative step returns tabular data a person should inspect, copy into a spreadsheet, or re-run with a fresh dataset.
- Do not use it for sortable, filterable operational grids — use `data-table` for those.

## Install

```bash
npx shadcn@latest add @kumi/generated-table-card
```

## Usage

```tsx
import { GeneratedTableCard } from "@kumi/ui/generated-table-card"

<GeneratedTableCard
  title="Q3 relay usage"
  sourceNote="Generated from the billing export · verify totals"
  columns={[
    { key: "relay", label: "Relay" },
    { key: "runs", label: "Runs", align: "right" },
    { key: "cost", label: "Cost", align: "right" },
  ]}
  rows={[
    { relay: "relay-07", runs: 128, cost: "$12.40" },
    { relay: "relay-12", runs: 94, cost: "$9.10" },
  ]}
  onCopyTsv={(tsv) => console.log(tsv)}
/>
```

Pass `datasets` instead of `columns`/`rows` to enable **Regenerate**, which cycles the active dataset (uncontrolled by default, or controlled via `datasetIndex` + `onDatasetChange`).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | dataset title / `"Generated table"` | Card title |
| `sourceNote` | `string` | dataset note / verify reminder | Provenance line under the title |
| `aiLabel` | `string` | `"AI generated"` | Badge label; `""` hides the badge |
| `caption` | `string` | title + row count | Screen-reader-only `<caption>` |
| `columns` | `GeneratedTableColumn[]` | `[]` | `{ key, label, align?, numeric? }`; ignored when `datasets` is set |
| `rows` | `GeneratedTableRow[]` | `[]` | Row objects keyed by column key |
| `datasets` | `GeneratedTableDataset[]` | — | `{ id, title?, sourceNote?, caption?, columns, rows }` datasets for Regenerate |
| `datasetIndex` / `defaultDatasetIndex` | `number` | `0` | Controlled / initial active dataset |
| `onDatasetChange` / `onRegenerate` | `(dataset, index) => void` | — | Called when Regenerate cycles |
| `onCopyTsv` | `(tsv: string) => void` | — | Called with the exact TSV payload |
| `copyLabel` / `copiedLabel` / `regenerateLabel` | `string` | `"Copy TSV"` / `"Copied"` / `"Regenerate"` | Footer button labels |
| `showRegenerate` | `boolean` | auto (needs 2+ datasets) | Forces the Regenerate button on/off |
| `disabled` | `boolean` | `false` | Disables both footer buttons |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `"default"` / `"md"` | Card tone and padding density |
| `className` | `string` | — | Merged after the variant classes |

The TSV payload joins labels with tabs, one row per line, and collapses embedded tabs/newlines to spaces so the result stays valid when pasted into a spreadsheet.

## Behavior

- **Copy TSV** builds the payload from the currently visible columns/rows (header label row first), writes it with `navigator.clipboard` (textarea fallback in non-secure contexts), flips the label/icon to **Copied** for 1.6s, and calls `onCopyTsv`. Cycling datasets resets the copied state.
- **Regenerate** advances to the next dataset, wrapping after the last. In controlled mode it only calls `onDatasetChange`/`onRegenerate` — the parent owns the index.
- Numeric values render right-aligned in the dotmatrix face; the first column reads as foreground ink.
- Empty `rows` render a single "No rows in this generated table yet." cell and a `0 rows` count.

## Accessibility

- The table carries a screen-reader-only `<caption>` naming the table and its row count; column headers use `scope="col"`.
- The row count is a polite live region, so dataset cycling is announced.
- Both footer actions are real buttons with visible focus rings and ≥28px targets; the copied state is announced via `aria-live` on the label.
- Motion is limited to the shared eased button/card transitions, disabled under `prefers-reduced-motion`.

## Do / don't

- **Do** pass a specific `sourceNote` (system, export, date range) so readers can judge freshness.
- **Do** keep cell values free of tabs/newlines when possible; they are collapsed in TSV but shown verbatim on screen.
- **Don't** use it for interactive grids that need sorting or selection — use `data-table`.
- **Don't** rely on Regenerate with a single dataset; the button hides itself instead of cycling onto itself.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
