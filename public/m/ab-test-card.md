# AB Test Card

Compares A/B variants by metric rate. Rates are computed from `conversions / visitors` (or taken from `rate`), the leader gets a badge and a longer bar, and a significance note explains whether the gap can be trusted yet.

## When to use

- Use it to report a finished or running A/B comparison.
- Do not use it to edit traffic splits — use `ExperimentPanel` for allocation.

## Install

```tsx
import { AbTestCard } from "@kumi/ui/ab-test-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title / metric | string | Checkout headline test / Conversion | Header copy |
| variants | AbTestVariant[] | A 512/12480, B 591/12310 | `{ id, name, visitors, conversions, rate? }` |
| confidence | number | 95 | Below 95 the note warns instead of declaring significance |
| significanceNote | string | — | Overrides the computed note |
| winnerId / onPickWinner | string / fn | — | Controlled winner; renders Pick buttons when given |

## Accessibility

- Each bar is a labelled progressbar whose `aria-valuetext` states rate and raw counts.
- Leader/winner state is words (`LEADER`, `Winner` with `aria-pressed`) plus colour; bars ease and collapse under `prefers-reduced-motion`.
- Counts use dotmatrix tabular numerals so columns stay aligned at 390px.

## Do / Don't

- Do keep visitor counts honest — the note is only as good as the sample.
- Don't pick a winner from the amber "not yet significant" state without noting the risk.
