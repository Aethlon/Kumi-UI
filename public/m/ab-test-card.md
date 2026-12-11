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

## Motion & touch

- Variant rows stage in once with `s02-list-in` (≤300ms stagger); rate bars tween `width` 500ms `--ease-smooth` when values change, and the LEADER badge fades in with `s02-overlay-in`. Emerald lives only on the leader bar/badge beside the printed LEADER word.
- Pick-winner buttons keep the shared Button press/focus treatment (44px on coarse pointers); nothing is hover-only and the card fits 390px with no horizontal overflow.
- The example autoplays a calm 2.6s cycle of conversions (the leader flips), pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do keep visitor counts honest — the note is only as good as the sample.
- Don't pick a winner from the amber "not yet significant" state without noting the risk.
