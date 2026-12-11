# Vertical tabs

A vertical tablist for switching between peer sections that sit beside their content, built on the Tabs primitive.

## When to use

- Use it for settings-style or detail pages where section names stay visible next to the panel.
- Do not use it for page navigation — use `side-nav` or links with `aria-current` instead. For horizontal switching use `underline-tabs` or `segmented-tabs`.

## Install

```tsx
import {
  VerticalTabs,
  VerticalTabsContent,
  VerticalTabsList,
  VerticalTabsTrigger,
} from "@kumi/ui/vertical-tabs"
```

## Usage

```tsx
<VerticalTabs defaultValue="overview">
  <VerticalTabsList aria-label="Section">
    <VerticalTabsTrigger value="overview">Overview</VerticalTabsTrigger>
    <VerticalTabsTrigger value="activity">Activity</VerticalTabsTrigger>
  </VerticalTabsList>
  <VerticalTabsContent value="overview">…</VerticalTabsContent>
  <VerticalTabsContent value="activity">…</VerticalTabsContent>
</VerticalTabs>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | string | — | Controlled / uncontrolled active tab |
| `onValueChange` | (value, details) => void | — | Fired on activation |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | Inherited from Tabs; vertical by default |
| `size` | `"sm" \| "md"` | `"md"` | List padding and trigger height (on `VerticalTabsList` / `VerticalTabsTrigger`) |

## Accessibility

- Full tablist semantics: `role="tablist"`, `aria-selected`, roving tabindex.
- `ArrowDown` / `ArrowUp` move between tabs and activate on focus, `Home` / `End` jump to the ends, disabled tabs are skipped.
- Every trigger carries a visible `focus-visible` ring and a coarse-pointer 44px target; panels stage in with `s02-list-in` on switch.
- The example cycles tabs every 2.6s, pausing on hover/focus and handing over on first interaction; static under reduced motion.

## Do / Don't

- Do keep labels short — the list column is sized by its longest trigger.
- Don't nest interactive elements inside a trigger.
