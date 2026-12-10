import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@kumi/ui/avatar"

# Avatar

Avatar is the circular identity mark for a person or bot: an image when one exists, initials while it loads or when it does not. It is built on the Base UI avatar primitive, which swaps image and fallback automatically based on load state.

Use Avatar next to names in rosters, comments, and member lists, and in overlapping stacks for collaborators. For agents at a glance, AgentCard already bundles an initials avatar with status; Avatar is for the standalone mark and simple groups.

## Installation

```bash
npx shadcn@latest add @kumi/avatar
```

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@kumi/ui/avatar"

<Avatar>
  <AvatarImage src="/avatars/jules-kato.png" alt="Jules Kato" />
  <AvatarFallback>JK</AvatarFallback>
</Avatar>

<Avatar size="sm">
  <AvatarFallback>AM</AvatarFallback>
</Avatar>
```

<div className="mt-6 grid gap-6">
  <div className="flex items-center gap-3">
    <Avatar size="sm"><AvatarFallback>JK</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>AM</AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback>SV</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>RT</AvatarFallback><AvatarBadge /></Avatar>
  </div>
  <AvatarGroup>
    <Avatar><AvatarFallback>JK</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>AM</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>SV</AvatarFallback></Avatar>
    <AvatarGroupCount>+4</AvatarGroupCount>
  </AvatarGroup>
</div>

## API

- `size` on `Avatar` — `sm`, `default`, or `lg`. Drives the whole mark: fallback text and the presence badge scale with it, and groups follow the largest avatar.
- `AvatarImage` — the photo. `src` and `alt` forward to the img element; the primitive keeps it hidden until it loads and falls back if it errors.
- `AvatarFallback` — the initials shown during load or on error. Keep it to two characters so it reads as a mark, not a word.
- `AvatarBadge` — small dot pinned to the bottom-right for presence, with a `tone` (`default`, `emerald`, `amber`, `rose`, `sky`, `violet`) that tweens between semantic hues. Decorative only: pair it with text status a screen reader can announce.
- `AvatarGroup` and `AvatarGroupCount` — overlapping stack with hover lift, plus a trailing count cell such as `+4`.
- `className` — additional classes merged onto each part's root element.

## Accessibility

- Always give `AvatarImage` meaningful `alt` text (the person's name). Fallback initials alone are read as letters, not a name.
- The `AvatarBadge` dot is visual only. Announce presence in adjacent text — for example "online" beside the name — rather than relying on the dot.
- `AvatarGroupCount` text like `+4` is ambiguous on its own. Give the group an `aria-label` such as "7 members, 4 more not shown" when the count matters.

## Motion

- The image fades and settles in (and out) over 200ms as it loads, using the primitive's starting/ending style attributes; the fallback crossfades underneath.
- The presence badge pops in once (`s02-check-pop`) and its tone transitions over 200ms with the snappy ease when the status changes.
- In a group, hovering an avatar lifts it slightly and brings it forward with ring emphasis, so the covered face becomes readable before you commit to anything.
- All avatar motion collapses under the global `prefers-reduced-motion` rules.

## When to use

- People and bots beside names in lists, comments, headers, and rosters.
- Stacks of collaborators with `AvatarGroup` and a trailing count.
- Presence dots next to an already-named person.

## When not to use

- Status-carrying rows where name plus state must scan together — use AgentCard or a list row with StatusIndicator.
- Interactive targets — Avatar has no button semantics. Wrap it in a real button or link with an accessible label.
- Decorative initials as headings — the fallback is a load state, not a typographic device.
