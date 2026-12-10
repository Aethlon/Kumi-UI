# PR Card

Pull request title, status badge, checks progress, and change counts in one matte card. The header is a button when `onOpen` is supplied; the checks bar and counts stay outside it.

## Installation

```bash
npx shadcn@latest add @kumi/pr-card
```

## Usage

```tsx
import { PrCard } from "@kumi/ui/pr-card"

<PrCard number={248} title="feat(diff): diff viewer pro" status="open" checks={{ passed: 11, total: 14, failed: 1 }} additions={612} deletions={84} filesChanged={9} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `number` | number | — | PR number, shown as `#n` in dotmatrix |
| `title` | string | — | PR title (truncates to one line) |
| `status` | `"open" \| "merged" \| "closed" \| "draft"` | `"open"` | Status badge |
| `author` / `branch` | string | — | Dotmatrix meta line |
| `checks` | `{ passed, total, failed? }` | — | Checks progress bar and counts |
| `additions` / `deletions` / `filesChanged` | number | — | Change-count pills |
| `onOpen` | `(number) => void` | — | Makes the header a button |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` for PR list rows.

## Accessibility

- The header button (when `onOpen` is set) is keyboard reachable with a visible focus ring, is 44px tall on touch, and presses with a scale-down; the progress bar carries its own text label.
- Status is spelled out in the badge; checks are `passed/total` text, not colour alone, and the checks block is a polite live region.
- Progress width transitions use the shared eased tween and honour reduced motion globally.

## Motion

- Change-count chips cascade in once on mount (`s02-list-in`, ≤ 290ms).
- The checks percentage re-enters with a short eased rise when the reading changes; the meter fill tweens.
- Hover lifts the header by a pixel and press settles it back (`--ease-snappy`); all of it collapses under `prefers-reduced-motion`.

## Do / Don't

- Do feed the same checks object your `pr-status` panel renders, so both surfaces agree.
- Don't nest a second button (merge/close) inside the header — put actions in a footer row.

## Related

- [`pr-status`](#/docs/pr-status) — Per-check list behind the summary
- [`diff-stat-bar`](#/docs/diff-stat-bar) — Add/delete proportion bar
