# Widget Block

A finished dashboard tile shell: icon-tile header with title, status dot and
badge, an overflow menu, a content slot, and a dotmatrix footer meta line.
Unlike `block-card` (a page-builder list row with drag and visibility
controls), `widget-block` is the static chrome around a live metric — you
bring the content, it brings the frame.

## When to use

- Use it for dashboard tiles: KPI cards, live charts, feed previews, health
  summaries.
- Do not use it for editable builder lists (use `block-card`), settings
  panels, or anything that needs drag reordering.

## Install

```tsx
import { WidgetBlock } from "@kumi/ui/widget-block"
```

## Usage

```tsx
<WidgetBlock
  title="Signups"
  subtitle="Last 24 hours"
  icon={<Gauge size={16} weight="light" />}
  status="live"
  statusLabel="Live"
  meta="UPDATED 08:42"
  actions={[
    { id: "pause", label: "Pause updates", shortcut: "⌘P" },
    { id: "refresh", label: "Refresh now" },
  ]}
  onAction={(id) => {/* react to the chosen action */}}
>
  {/* metric, chart, or feed */}
</WidgetBlock>
```

The overflow menu is a composed `DropdownMenu`: pass `actions` (each with an
`id`, `label`, optional `shortcut`, `destructive`, `disabled`, and
`onSelect`) and handle choices via `onAction` or per-action `onSelect`.
Menu choices often update the footer `meta` line — e.g. pausing a live
widget flips the status to `warn` and rewrites the meta to "PAUSED …".

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode | — | Widget name in the header |
| subtitle | ReactNode | — | Secondary line under the title |
| icon | ReactNode | — | Glyph inside the header icon tile (decorative) |
| status | `"live" \| "ok" \| "warn" \| "error" \| "idle"` | — | Status dot tone |
| statusLabel | string | — | Badge label next to the dot |
| actions | `WidgetBlockAction[]` | — | Overflow menu rows; menu renders only when non-empty |
| onAction | `(id, action) => void` | — | Fired when a menu row is chosen |
| menuLabel | string | `"<title> actions"` | Accessible name for the overflow trigger |
| meta | ReactNode | — | Footer meta line (dotmatrix) under a hairline |
| disabled | boolean | — | Disables the overflow trigger |
| variant | `"default" \| "muted"` | `"default"` | Surface variant |
| size | `"compact" \| "default" \| "wide"` | `"default"` | Density: padding, gaps, icon tile, footer inset |
| children | ReactNode | — | Content slot |
| className | string | — | Merged after the component classes |

## Variants

- `variant`: `default` card surface, `muted` quieter well.
- `size`: `compact` (dense grids), `default`, `wide` (hero tiles).

Hover is brightness-only (`hover:brightness-[1.03]`) with an eased
`--ease-snappy` tween — no lift or glow, so a full dashboard never jitters.

## Accessibility

- The overflow trigger is a real button with an accessible name derived from
  the title; the menu keeps Base UI keyboard semantics (Escape closes,
  arrows move with `data-highlighted` styling).
- A status without a `statusLabel` still exposes the status word via
  screen-reader-only text; the dot itself is `aria-hidden`.
- The live dot pulses only until `prefers-reduced-motion`, and all
  transitions collapse under `motion-reduce`.
- Focus rings stay visible on the trigger (`focus-visible:ring-ring/50`).

## Do / Don't

- Do keep `meta` short telemetry ("UPDATED 08:42 · LIVE") in dotmatrix.
- Do drive `status`/`meta` from the same state your menu actions mutate.
- Don't nest cards inside the content slot; put flat content in it.
- Don't use it as an editable builder row — that is `block-card`'s job.
