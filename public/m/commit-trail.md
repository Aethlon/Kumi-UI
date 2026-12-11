# Commit trail

Commit history on a vertical rail with tag badges. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/commit-trail
```

## Usage

```tsx
import { CommitTrail } from "@kumi/ui/commit-trail"

export default function CommitTrailDemo() {
  return (
    <CommitTrail
      commits={[
        {
          hash: "a013f42",
          message: "Add inline diff review for prose suggestions",
          author: "jenit",
          time: "2h ago",
          tag: "feat",
          additions: 143,
          deletions: 37,
        },
        {
          hash: "9c2bd18",
          message: "Fix strike-through color on rejected deletions",
          author: "marisol",
          time: "5h ago",
          tag: "fix",
          additions: 6,
          deletions: 4,
        },
        {
          hash: "41de907",
          message: "Bump token scale and refresh catalog",
    // …
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the surface; content itself is read-only.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`webhook-log`](#/docs/webhook-log) — Webhook log
- [`request-inspector`](#/docs/request-inspector) — Request inspector

## Motion & interaction

Rows cascade in once on mount (s02-list-in stagger); the newest commit node pulses calmly (s02-breathe) with its printed tag word. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
