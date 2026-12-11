# Character Card

A story and game character profile card: portrait area with an initials sigil, name, role badge, trait chips, a mood/status dot, and an edit button — composed from the Avatar, Badge, Button, and Card primitives on matte token surfaces.

## When to use

- Use it for rosters, party/member lists, story character sheets, and game save/profile summaries where a character needs to be scanned at a glance.
- Do not use it for agent runs, approvals, or people directories with identity documents — use `AgentCard` or a plain profile card there instead.

## Installation

```bash
npx shadcn@latest add @kumi/character-card
```

## Usage

```tsx
import { CharacterCard } from "@kumi/ui/character-card"

<CharacterCard
  name="Mira Solace"
  role="Wayfarer"
  meta="LVL 12 · CHAPTER 03"
  description="A tide-chart cartographer who trusts weather over maps."
  traits={["Brave", "Curious", "Witty"]}
  mood="cheerful"
/>
```

Pass `portraitSrc` and `portraitAlt` to show artwork instead of the initials sigil. Trait chips toggle on click; hold the active set yourself with `activeTraits` + `onTraitToggle`, or let the card manage it. The mood pill becomes a button when `onMoodChange` is provided. The Edit button opens an inline name editor (Enter saves, Escape cancels) and reports through `onNameChange` / `onEdit`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Character display name; initials sigil derives from it |
| role | string | — | Role label shown as a badge beside the name |
| meta | string | — | Dotmatrix telemetry line, e.g. `LVL 12 · CHAPTER 03` |
| description | string | — | One or two lines of character description |
| portraitSrc | string | — | Portrait image URL; falls back to initials |
| portraitAlt | string | name | Alt text for the portrait image |
| traits | string[] | [] | Trait labels rendered as toggleable chips |
| activeTraits | string[] | all traits | Controlled active trait set |
| mood | `cheerful` \| `calm` \| `focused` \| `weary` \| `mischievous` | `calm` | Mood driving the status dot and label |
| moodLabel | string | mood label | Overrides the mood label text |
| layout | `default` \| `compact` | `default` | Portrait band density |
| editable | boolean | `true` | Shows the Edit button and inline name editing |
| editLabel | string | `Edit` | Label for the edit trigger |
| onNameChange | (name: string) => void | — | Called with the saved name |
| onEdit | (name: string) => void | — | Called after an inline edit is confirmed |
| onTraitToggle | (trait: string, active: boolean) => void | — | Called when a trait chip toggles |
| onMoodChange | (mood) => void | — | Makes the mood pill a button; called with the current mood |
| children | ReactNode | — | Extra content below the traits |

## Variants

- `layout`: `default` (full portrait band) or `compact` (smaller band and sigil).
- `mood` dot tones: emerald (cheerful), sky (calm), brand (focused), amber (weary), violet (mischievous) — semantic reactive tokens only.

## Accessibility

- Trait chips are real buttons with `aria-pressed`; the group is labelled "Character traits".
- The mood pill is a labelled button when `onMoodChange` is provided, otherwise `role="status"` text with an `aria-label`.
- Inline editing uses a labelled input (`autoFocus`, Enter to save, Escape to cancel); Save/Cancel and Edit keep visible `focus-visible` rings.
- All motion is eased token tweens and collapses under `prefers-reduced-motion` (`motion-reduce:transform-none`).

## Motion & touch

- The mood dot tweens its tone over 200ms (always paired with the printed mood word), trait checks pop in, the inline name editor and saved name reveal with a short eased tween — all collapsing under `prefers-reduced-motion` to the same end state.
- Trait chips, the mood control, the name input and Edit/Save/Cancel grow to 44px targets on coarse pointers.
- The example autoplays the mood cycle every ~2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## Do / Don't

- Do keep `meta` in the dotmatrix face (levels, chapters, IDs) and body copy in normal weight.
- Do pass `portraitAlt` whenever `portraitSrc` is set.
- Don't use trait chips as navigation — they toggle state, they don't route.
- Don't overload the description; one or two lines keep the card scannable at 390px.
