# Segmented tabs

Equal-width segments in a single matte track for switching between peer views, built on the Tabs primitive.

## When to use

- Use it for compact peer-view switching (Day / Week / Month) where segments share width equally.
- Do not use it for navigation between pages — use links with `aria-current` (`tab-bar`, `progress-nav`) instead. For a plain toggle without panels, prefer `segmented-control`.

## Install

```tsx
import { SegmentedTabs, SegmentedTabsContent, SegmentedTabsList, SegmentedTabsTrigger } from "@kumi/ui/segmented-tabs"
```

## Usage

```tsx
<SegmentedTabs defaultValue="day">
  <SegmentedTabsList aria-label="Time window">
    <SegmentedTabsTrigger value="day">Day</SegmentedTabsTrigger>
    <SegmentedTabsTrigger value="week">Week</SegmentedTabsTrigger>
  </SegmentedTabsList>
  <SegmentedTabsContent value="day">…</SegmentedTabsContent>
  <SegmentedTabsContent value="week">…</SegmentedTabsContent>
</SegmentedTabs>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | string | — | Controlled / uncontrolled active tab |
| `onValueChange` | (value, details) => void | — | Fired on activation |
| `size` | `"sm" \| "md"` | `"md"` | Track padding and segment height |

## Accessibility

- Full tablist semantics: `role="tablist"`, `aria-selected`, roving tabindex, arrow/Home/End keys, disabled tabs skipped.
- The sliding indicator is an eased tween and collapses under `prefers-reduced-motion` (handled by the Tabs primitive).

## Do / Don't

- Do give the list an `aria-label` describing what the segments switch.
- Don't put long labels in segments — they share width equally and will truncate.

## Interaction

- Triggers are 44px tall on touch widths, press to `scale(0.98)`, and tween color/background over 200ms `--ease-snappy`; the sliding indicator comes from the Tabs primitive and settles instantly under `prefers-reduced-motion`.
- Panels re-enter with `s02-list-in` on activation.
- The example autoplays the active segment every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.
