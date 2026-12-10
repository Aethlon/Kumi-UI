# Cancel actions

The abandon path for a composer: a quiet cancel button plus an optional destructive *discard* that arms on first press (`Confirm discard?`) and only fires on the confirming press, disarming after four seconds.

## When to use

- Use it when leaving would lose edits, alongside `SubmitActions` for the forward path.
- Do not use it as the only footer of a form with no destructive outcome; use `SubmitActions` with a secondary action.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| cancelLabel | string | `"Cancel"` | Quiet button label |
| discardLabel | string | - | Destructive button label; omit to hide it |
| status | ReactNode | - | Helper text shown opposite the buttons |
| disabled | boolean | `false` | Blocks both actions and disarms discard |
| onCancel | () => void | - | Fired immediately on cancel |
| onDiscard | () => void | - | Fired on the confirming discard press |
| variant | `"default" \| "quiet"` | `"default"` | Bordered bar or flush row |
| size | `"sm" \| "md"` | `"md"` | Density |
| align | `"start" \| "end" \| "between"` | `"end"` | Row alignment |

## Motion

The status line is a polite live region whose text pops in (`s02-pop-in`) as it changes, and the discard label re-keys to `Confirm discard?` with the same pop when armed — the armed button also carries a destructive ring and `data-armed`, so state changes are visible, never instant swaps. Both buttons are 44px tall on touch screens (compact density returns at `sm`) with the shared press polish. Reduced motion collapses the pops. The example cycles status lines every 2.8s, pausing on hover/focus and handing over permanently on first interaction.

## Accessibility

The row is a labelled `role="group"`. The armed discard button exposes `aria-pressed="true"` and renames itself to `Confirm discard?`, so the two-step intent is announced; both buttons are natively disabled together.

## Do / don't

- Do explain the consequence in `status` when a discard loses work.
- Do not make the primary (submit) action destructive-styled; reserve that for discard.
