# Checkbox Card

A multi-select card presenting a checkbox choice with title, description and meta.

## When to use

picking any number of options presented as cards

- Do not use it for single-select choices; use Radio Card there.

## Installation

```tsx
import { CheckboxCard } from "@kumi/ui/checkbox-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` / `meta` | `string` | — | Card copy; meta renders in dotmatrix |
| `checked` / `defaultChecked` | `boolean` | `false` | Controlled or uncontrolled state |
| `onCheckedChange` | `(checked: boolean) => void` | — | Fires with the next checked state |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

The embedded checkbox keeps `role="checkbox"` and `aria-checked`, activated by click, Space or Enter, with a focus-visible ring; clicking anywhere on the card body toggles too. The checked state pairs the check indicator with a brand selected ring on the card.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.

## Micro-interactions

- The card presses at scale(0.98) over 120ms; the selected brand ring, border and tint transition with it, and keyboard focus shows a card-level ring (`focus-within`). Selected state is exposed as `data-selected`.
- Long press: holding the card (or its checkbox) for 500ms shows a progress bar (`data-pressing`) and toggles exactly once - the trailing click is suppressed. Moving beyond tolerance or Escape cancels the hold.
- Equivalents: a quick click toggles on release, and the embedded checkbox is the full keyboard path (Space/Enter). The hold is a shortcut, never the only way.