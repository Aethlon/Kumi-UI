# Choice Card

A single-choice card for native radio groups, with arrow-key navigation between cards sharing a `name`.

## When to use

form choices that must submit as a radio group

- Do not use it for async or single standalone cards; use Radio Card there.

## Installation

```tsx
import { ChoiceCard } from "@kumi/ui/choice-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` / `value` | `string` | — | Radio group name and this card value |
| `title` / `description` / `meta` | `string` | — | Card copy; meta renders in dotmatrix |
| `checked` / `defaultChecked` | `boolean` | `false` | Controlled or uncontrolled state |
| `onCheckedChange` | `(checked: boolean, value: string) => void` | — | Fires when this card becomes checked |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

A visually hidden native radio drives a styled label card, so browser arrow-key roving and form submission work unchanged. The focus ring follows the hidden input through `peer-focus-visible`. Control the group from one shared state value for single-select behavior.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Motion & touch

- The label card is at least 44px tall, touches without delay, and presses at `active:scale-[0.98]` over 120ms `--ease-snappy`; the selected brand ring and the radio dot (opacity + scale) tween with the change.
- Selection is exposed as `data-selected` on the card wrapper in addition to the native radio's `checked` state.
- The example autoplays the size selection every 2.6s, pauses on hover/focus, and hands over on first interaction.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
