# Scroll tabs

Underline tabs in a horizontally scrollable viewport for tab sets too long to fit one row, with faded edges hinting at more content. Built on the Tabs primitive.

## When to use

- Use it when a section has many peer views (6+ tabs) that must stay in one row at 390px.
- Do not use it for 2–4 tabs — use `underline-tabs` (no scrolling) or `pill-tabs` instead.

## Install

```tsx
import {
  ScrollTabs,
  ScrollTabsContent,
  ScrollTabsList,
  ScrollTabsTrigger,
} from "@kumi/ui/scroll-tabs"
```

## Usage

```tsx
<ScrollTabs defaultValue="overview">
  <ScrollTabsList aria-label="Console section">
    <ScrollTabsTrigger value="overview">Overview</ScrollTabsTrigger>
    <ScrollTabsTrigger value="deployments">Deployments</ScrollTabsTrigger>
  </ScrollTabsList>
  <ScrollTabsContent value="overview">…</ScrollTabsContent>
  <ScrollTabsContent value="deployments">…</ScrollTabsContent>
</ScrollTabs>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | string | — | Controlled / uncontrolled active tab |
| `onValueChange` | (value, details) => void | — | Fired on activation |
| `size` | `"sm" \| "md"` | `"md"` | List gap and trigger height |

## Accessibility

- Full tablist semantics: `role="tablist"`, `aria-selected`, roving tabindex.
- Arrow keys move between tabs and activate on focus (the focused tab scrolls into view), `Home` / `End` jump to the ends, disabled tabs are skipped.
- Overflow is contained: the list scrolls inside its viewport (`overflow-x-auto`, `max-w-full`) and never pushes the page sideways at 390px. The edge fade is a mask, not a blur overlay.
- Every trigger carries a visible `focus-visible` ring.

## Do / Don't

- Do keep labels short — the row scrolls, and every extra character costs panning.
- Don't put the page itself in a horizontal scroller to compensate; let this list own its overflow.

## Interaction

- Triggers are 44px tall on touch widths, press to `scale(0.98)`, and tween color/border/background over 200ms `--ease-snappy`; the list scrolls only inside its own viewport (`overscroll-x-contain`, edge-faded mask) so nothing overflows at 390px.
- Panels re-enter with `s02-list-in` on activation; smooth scrolling and all transitions collapse under `prefers-reduced-motion`.
- The example autoplays the active tab every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.
