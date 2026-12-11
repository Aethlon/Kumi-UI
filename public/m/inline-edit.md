# Inline Edit

A labelled value that turns into a text input on click. Enter, the check button, or blur saves; Escape or the X button cancels and restores the previous value.

## Install

```tsx
import { InlineEdit } from "@kumi/ui/inline-edit"
```

## When to use

- Use for one labelled field edited in place inside a detail view or table row.
- Do not use for free prose (EditableText) or formatted numbers (EditableValue).

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `value` / `defaultValue` | string | Controlled / uncontrolled value |
| `onSave` / `onChange` | `(value: string) => void` | Both fire on commit |
| `label` | string | Linked label above the field |
| `placeholder` | string (default `Not set`) | Shown muted when empty |
| `disabled` / `readOnly` | boolean | Blocks entering edit mode |
| `size` | `sm \| default \| lg` | Field height |

## Accessibility

The display value is a real button, so keyboard users activate it with Enter/Space, land in the focused input, and return focus to the trigger after saving or cancelling. Blurring past the field commits, matching the Enter contract.

## Do / don't

- Do wire `onSave` to persist immediately; there is no surrounding form submit.
- Don't put long multi-line copy here — use EditableText with `multiline`.

## Micro-interactions

- The trigger presses at scale(0.98) over 120ms and is 44px tall on touch widths. The pencil affordance is always visible (60% opacity, full on hover/focus-within) - never hover-only.
- Long press: holding the trigger for 500ms (progress bar, `data-pressing`) enters edit mode to rename. Click, Enter/Space, or Shift+F10 from the keyboard do the same; Escape or moving beyond tolerance cancels the hold.
- Saving swaps the pencil for an emerald check that pops in over 250ms (`data-saved`) before settling back. Activating a read-only value shakes once (\<=200ms, `data-shaking`) instead of silently doing nothing.

## Interaction

- Entering edit mode stages the edit row in with \s02-dialog-in\ (\data-editing\ on the root); the trigger keeps its 120ms press tween, long-press progress bar, saved-check pop and one-time shake on read-only activation.
- The example autoplays the title value cycling every 2.6s, pausing on hover/focus, handing over permanently on interaction, and staying static under \prefers-reduced-motion\.
