# Diff timeline

Per-file change bars with expandable edit rows. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/diff-timeline
```

## Usage

```tsx
import { DiffTimeline } from "@kumi/ui/diff-timeline"

export default function DiffTimelineDemo() {
  return (
    <DiffTimeline
      files={[
        {
          path: "src/components/ui/inline-diff.tsx",
          added: 128,
          removed: 34,
          edits: [
            { label: "Add InlineDiff prose renderer", added: 96, removed: 0 },
            { label: "Rework segment state", added: 32, removed: 34 },
          ],
        },
        {
          path: "src/docs/catalog.ts",
          added: 12,
          removed: 3,
          edits: [
            { label: "Register Developer entries", added: 12, removed: 3 },
          ],
        },
        {
          path: "src/lib/index.ts",
          added: 3,
          removed: 1,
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

- [`commit-trail`](#/docs/commit-trail) — Commit trail
- [`webhook-log`](#/docs/webhook-log) — Webhook log

## Interaction notes

- File rows are 44px targets; expanding edits animates grid-template-rows 0fr to 1fr with opacity (never an instant swap) and the add/remove bars tween width on data change. The example alternates file datasets every 2.6s so totals and bars tween.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
