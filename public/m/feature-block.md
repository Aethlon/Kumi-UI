# Feature Block

FeatureBlock is a features section: an optional eyebrow, section heading, and intro line above a responsive grid of feature cells. Each cell is a matte card with an icon in a tonal square (Phosphor `light`, passed by the consumer), a title, and one line of copy.

## When to use

- A landing or docs section that lists what a product or surface does, in 2–4 columns.
- Replacing a hand-rolled heading-plus-card-grid with one token-driven block.

Do not use it for metrics (use MetricCard), pricing tiers, or clickable navigation cards — cells are static content, not links.

## Installation

```bash
npx shadcn@latest add @kumi/feature-block
```

## Usage

```tsx
import { Lightning, ShieldCheck } from "@phosphor-icons/react"
import { FeatureBlock } from "@kumi/ui/feature-block"

<FeatureBlock
  eyebrow="Why Kumi"
  title="Built for agentic work"
  description="Everything a run needs in one quiet section."
  columns="3"
  features={[
    {
      id: "streaming",
      icon: <Lightning size={20} weight="light" aria-hidden />,
      title: "Streaming-ready",
      description: "Runs stream in real time with no polling delay.",
    },
    {
      id: "guarded",
      icon: <ShieldCheck size={20} weight="light" aria-hidden />,
      title: "Guarded by default",
      description: "Every run passes approval gates before it ships.",
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | — | Small telemetry line above the title. |
| `title` | `ReactNode` | — | Section heading, rendered as an `h2`. |
| `description` | `ReactNode` | — | One-line intro under the title. |
| `features` | `FeatureBlockItem[]` | — | Cells to render: `{ id?, icon?, title, description? }`. `icon` is any node, typically a Phosphor icon with `weight="light"`. |
| `columns` | `"2" \| "3" \| "4"` | `"3"` | Desktop column count (`lg`). Below `sm` the grid is always one column. |
| `gridClassName` | `string` | — | Extra classes merged onto the grid. |
| `children` | `ReactNode` | — | Custom grid content; replaces `features` when given. |
| `className` | `string` | — | Merged onto the root `section`. |

Exported variant maps: `featureBlockVariants`, `featureBlockGridVariants` (the `columns` map), `featureBlockCellVariants`, `featureBlockIconVariants`.

## Accessibility

- The root is a `section` labelled by its heading (`aria-labelledby` points at the `h2` when `title` is set).
- Cells are a real list (`ul`/`li`); cell titles are `h3`s under the section `h2`.
- Icons are decorative: the tonal square is `aria-hidden`, so pass `aria-hidden` on the icon node itself as in the example. Meaning lives in the title and copy, never in color alone.
- Cells are not interactive, so they take no focus ring. Keep any controls you compose around the block (links, buttons) on the standard `focus-visible:ring-3 focus-visible:ring-ring/50` treatment.

## Motion

- Cells lift 2px and brighten slightly on hover over 200ms with `--ease-snappy`. There is no drop shadow.
- All hover motion collapses under `prefers-reduced-motion` (`motion-reduce:` resets the lift and transition).

## Responsive

One column on mobile (including 390px), two columns from `sm`, then the chosen `2`/`3`/`4` columns from `lg`.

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
