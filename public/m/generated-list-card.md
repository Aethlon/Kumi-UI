# Generated List Card

An AI list result card: header badge with a dotmatrix item count, rows that stagger in on an eased tween, a checkbox affordance per row, copy-all and regenerate actions, and a footer token meta line.

## When to use

- Presenting a model-generated list the user can curate (select, copy, regenerate).
- Showing generation telemetry (model, tokens, latency, run) beside the result.

Do not use it for editable/task tracking lists (see Task Checklist) or draggable ordering.

## Install

```tsx
import { GeneratedListCard, type GeneratedListItem } from "@kumi/ui/generated-list-card"
```

Composes the `Badge`, `Button`, and `Checkbox` primitives.

## Usage

```tsx
<GeneratedListCard
  title="Weekend trip packing list"
  items={[{ id: "passport", label: "Passport and documents", detail: "Essential" }]}
  model="Kumi-1"
  tokens={386}
  latencyMs={940}
  generation={1}
  onRegenerate={cycleNextSet}
  onCopyAll={(labels) => copy(labels)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Generated list"` | Card heading |
| `badgeLabel` | `string` | `"Generated"` | Header badge text |
| `tone` | `sky \| emerald \| …` | `sky` | Reactive hue for the header badge |
| `items` | `GeneratedListItem[]` | — | Rows: `{ id, label, detail? }` |
| `checkedIds` | `string[]` | — | Controlled checked ids; omit for uncontrolled |
| `defaultCheckedIds` | `string[]` | — | Initial checked ids when uncontrolled |
| `onCheckedChange` | `(item, checked, nextIds) => void` | — | Fired on every row toggle |
| `onCopyAll` | `(labels: string[]) => void` | — | Checked labels, or all labels when none checked; internal clipboard fallback when omitted |
| `onRegenerate` | `() => void` | — | Shows the Regenerate button; cycle your item set here |
| `copied` | `boolean` | — | Controlled copied state; flips internally when omitted |
| `showCopyAll` / `showRegenerate` | `boolean` | `true` / — | Action visibility |
| `model` / `tokens` / `latencyMs` / `generation` | `string \| number` | — | Footer dotmatrix meta segments |
| `footerMeta` | `string` | — | Overrides the composed footer meta |
| `cycleKey` | `string \| number` | — | Change to remount the list and replay the stagger |
| `emptyLabel` | `string` | `"No items generated yet."` | Empty-state text |
| `disabled` | `boolean` | `false` | Disables checkboxes and actions |

## Variants

- `variant`: `default` | `quiet`
- `size`: `sm` | `md`
- `tone`: `sky` | `emerald` | `amber` | `violet` | `cyan` | `rose` | `orange`

## Accessibility

- Each row checkbox is labelled `Select <label>` and is fully keyboard operable; buttons keep the shared visible focus ring.
- A visually hidden live region announces how many items are selected.
- Rows enter with the token `s02-list-in` stagger (CSS animation delays, eased); `prefers-reduced-motion` collapses the entrance via the token choreography guard. Regenerating replays the stagger by remounting the list.
- The card is usable at 390px: rows truncate labels and keep the detail readout from overflowing.

## Do / Don't

- Do pass a stable `cycleKey` (or new item ids) when regenerating so the stagger replays cleanly.
- Do keep `detail` short — it is a dotmatrix readout, not a second line of copy.
- Don't use a second hidden list inside the card; one component per folder.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
