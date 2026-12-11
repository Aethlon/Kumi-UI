# Pill tabs

Free-standing pill triggers for switching views or filtering content, built on the Tabs primitive.

## When to use

- Use it when a view switcher should read as discrete pills instead of a segmented track.
- Do not use it for page navigation — use `tab-bar`, `step-nav`, or links with `aria-current` instead.

## Install

```tsx
import { PillTabs, PillTabsContent, PillTabsList, PillTabsTrigger } from "@kumi/ui/pill-tabs"
```

## Usage

```tsx
<PillTabs defaultValue="overview">
  <PillTabsList>
    <PillTabsTrigger value="overview">Overview</PillTabsTrigger>
    <PillTabsTrigger value="telemetry">Telemetry</PillTabsTrigger>
  </PillTabsList>
  <PillTabsContent value="overview">…</PillTabsContent>
  <PillTabsContent value="telemetry">…</PillTabsContent>
</PillTabs>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | string | — | Controlled / uncontrolled active tab |
| `onValueChange` | (value, details) => void | — | Fired on activation |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | List gap and trigger height (on `PillTabsList` / `PillTabsTrigger`) |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Inherited from Tabs |

## Accessibility

- Full tablist semantics from the Tabs primitive: `role="tablist"`, `aria-selected`, roving tabindex.
- Arrow keys move between tabs (skipping disabled), `Home`/`End` jump to the ends, activation follows Base UI Tabs behavior.
- Every trigger carries a visible `focus-visible` ring; the active pill is also exposed via `data-active`.

## Do / Don't

- Do keep pill groups short (2–5 items); long sets belong in `scroll-tabs`.
- Don't nest interactive elements inside a trigger.

## Interaction

- Triggers are 44px tall on touch widths, press to `scale(0.98)`, and tween background/color/border over 200ms `--ease-snappy`; the active pill also carries the printed label and `aria-selected`.
- Panels re-enter with a short `s02-list-in` stagger on activation; all motion collapses to the end state under `prefers-reduced-motion`.
- The example autoplays its active tab every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.
