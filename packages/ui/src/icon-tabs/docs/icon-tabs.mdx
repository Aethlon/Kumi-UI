# Icon tabs

Icon-only tab triggers in a single matte track for compact view switching, built on the Tabs primitive.

## When to use

- Use it when space is tight and each destination has a familiar glyph (home, alerts, settings).
- Do not use it when labels carry meaning on their own — use `segmented-tabs` or `pill-tabs` with visible text.

## Install

```tsx
import {
  IconTabs,
  IconTabsContent,
  IconTabsList,
  IconTabsTrigger,
} from "@kumi/ui/icon-tabs"
```

## Usage

```tsx
<IconTabs defaultValue="home">
  <IconTabsList aria-label="Workspace view">
    <IconTabsTrigger value="home" label="Home">
      <House size={18} weight="light" aria-hidden />
    </IconTabsTrigger>
  </IconTabsList>
  <IconTabsContent value="home">…</IconTabsContent>
</IconTabs>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | string | — | Controlled / uncontrolled active tab |
| `onValueChange` | (value, details) => void | — | Fired on activation |
| `label` | string | required | Accessible name for the icon-only trigger (an explicit `aria-label` still wins) |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Track padding and square trigger size |

## Accessibility

- Every trigger requires a `label`, exposed as its accessible name — never ship an unnamed icon tab.
- Full tablist semantics: `role="tablist"`, `aria-selected`, roving tabindex, arrow/Home/End keys with activation on focus, disabled tabs skipped.
- Icons are decorative (`aria-hidden`); keep `focus-visible` rings intact.

## Motion

- Triggers tween background/colour over 200ms `--ease-snappy`, depress with `active:scale-[0.98]`, and reach a 44px touch target below `sm` (desktop keeps the compact square sizes).
- The active panel crossfades in with `s02-pop-in` when it becomes active (`data-active`), instead of snapping; the sliding indicator comes from the Tabs primitive.
- Under `prefers-reduced-motion` the panel pop and press scale collapse to the end state; roving tabindex and arrow-key activation are unchanged.

## Do / Don't

- Do keep icon tabs to 3–5 destinations with universally understood glyphs.
- Don't rely on icon meaning alone when the destination is ambiguous — add visible text (`segmented-tabs`).
