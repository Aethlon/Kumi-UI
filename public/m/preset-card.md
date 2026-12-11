# Preset Card

A generation preset card: preset name and badge, model/steps/guidance meta in dotmatrix type, mini parameter rows, an apply button with an applied state, duplicate/delete actions, and a switch row.

## When to use

- Use it for each saved generation preset in a preset library the owner applies, duplicates, or deletes.
- Do not use it for a single generation result — use `GenerationCard` or `Card` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Preset name in the header; also names the actions |
| badge | string | — | Short badge label next to the name, e.g. "Portrait" |
| model | string | — | Model shown first in the dotmatrix meta line |
| steps | number | — | Rendered as `STEPS <n>` in the meta line |
| guidance | number \| string | — | Rendered as `GUIDANCE <value>` in the meta line |
| sampler | string | — | Rendered as `SAMPLER <name>` in the meta line |
| parameters | PresetParameter[] | — | Mini rows (`{ label, value }`) in the muted well |
| applied | boolean | — | Controlled applied state; pair with `onApply` |
| defaultApplied | boolean | false | Initial applied state when uncontrolled |
| onApply | (applied: boolean) => void | — | Called with the next value when the apply button toggles |
| enabled | boolean | — | Controlled switch state; pair with `onEnabledChange` |
| defaultEnabled | boolean | true | Initial switch state when uncontrolled |
| onEnabledChange | (enabled: boolean) => void | — | Called when the switch toggles |
| toggleLabel | string | "Enabled" | Visible label for the switch row |
| applyLabel | string | "Apply" | Apply button label |
| appliedLabel | string | "Applied" | Button and badge label while applied |
| onDuplicate | () => void | — | When provided, renders a duplicate icon button |
| onDelete | () => void | — | When provided, renders a delete icon button |
| disabled | boolean | false | Disables the apply button, switch, and actions |
| variant | "default" \| "muted" | "default" | Card surface |
| size | "sm" \| "md" | "md" | Header and padding density |
| children | ReactNode | — | Extra content below the parameter rows |

## Variants

- **variant** — `default` (card surface) or `muted` (quiet well).
- **size** — `sm` or `md` padding.
- **applied** (boolean, internal) — while applied the card keeps a brand hairline and ring, shows an `Applied` badge, and the apply button reads as a pressed secondary action.

## Accessibility

- Apply is a toggle button (`aria-pressed`) with a preset-specific accessible name, so keyboard and screen-reader users hear the preset and its state.
- The switch carries a preset-specific `aria-label` ("Auto-apply for Portrait soft preset") and announces on/off.
- Duplicate and delete are icon buttons with preset-specific `aria-label`s and visible focus rings.
- Meta and parameter values use dotmatrix type as data, never as the only carrier of meaning — labels stay in body type.
- Transitions are eased tweens collapsed under `prefers-reduced-motion`.

## Do / Don't

- Do control `applied` when only one preset may be active at a time, and park deletions behind an undo affordance in the consumer.
- Do pass `onDuplicate`/`onDelete` only when the library supports those operations — absent handlers hide the buttons.
- Don't overload `parameters` with long prose; each row is a compact label/value pair.

## Interaction

The example applies each preset in turn every 2.6s; apply, toggle, duplicate, delete, and undo all hand over permanently. Apply and icon actions are 44px targets, and the brand Applied badge (with its printed word) pops in on apply.
