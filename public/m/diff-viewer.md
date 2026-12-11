# Diff viewer

Unified diff with gutter numbers and change stats. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/diff-viewer
```

## Usage

```tsx
import { DiffViewer } from "@kumi/ui/diff-viewer"

export default function DiffViewerDemo() {
  return <DiffViewer filename="src/fonts.ts" code={DIFF} />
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

- [`file-icon`](#/docs/file-icon) — File icon
- [`file-explorer`](#/docs/file-explorer) — File explorer

## Interaction notes

- Rows stagger in once on mount, long code scrolls horizontally inside the surface (overscroll-x-contain), and added/removed signs carry printed words. The example cycles two diffs every 2.6s and stays static under reduced motion.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
