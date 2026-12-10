# Avatar stack

An overlapping stack built on the `Avatar` primitives (`AvatarGroup` rhythm, ring separation) with a `+N` count chip when people exceed `max`.

## When to use

- Use it for "who is involved" previews on cards, runs and shares.
- Use a lone `Avatar` for a single person.
- Do not fake overlap with negative margins by hand - the group primitive owns the rhythm.

## Install

```tsx
import { AvatarStack } from "@kumi/ui/avatar-stack"
```

## Usage

```tsx
<AvatarStack
  max={3}
  label="Workspace members"
  people={[
    { name: "Miko Tanaka", initials: "MT", tone: "sky" },
    { name: "Grace Hopper", initials: "GH", src: "/gh.jpg" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `people` | `AvatarStackPerson[]` | - | `{ name, initials, src?, tone? }` per person |
| `max` | `number` | - | Visible avatars before the count chip |
| `overflowCount` | `number` | derived | Explicit hidden count (preview list of a larger roster) |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Avatar size |
| `label` | `string` | - | Accessible group label |
| `children` | `ReactNode` | - | Custom avatars when `people` is not used |
| `className` | `string` | - | Merged after component classes |

Slots: `avatar-stack`, `avatar-stack-group`, `avatar-stack-item`, `avatar-stack-overflow`. Empty `people` renders nothing.

## Accessibility

- The group is labelled via `label`; each person keeps their name as image `alt` or fallback label.
- The count chip announces `"N more"`. Hover lift collapses under `prefers-reduced-motion`.

## Motion

- People reveal once on mount with a 60ms stagger capped at 240ms (`s02-reveal`), so the stack assembles in under 300ms.
- The `+N` count re-keys and reveals over 250ms whenever the hidden count changes; `data-count` mirrors the value.
- The living example autoplays the visible count every ~2.6s: it pauses on hover/focus, hands over permanently on the first interaction, and stays static under `prefers-reduced-motion`.

## Do / don't

- Do supply `src` with fallback initials so a failed image still reads well.
- Don't rely on the stack alone to identify people - pair it with names in detail views.
