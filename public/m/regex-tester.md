# Regex tester

Pattern tester with live match highlighting and counts. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/regex-tester
```

## Usage

```tsx
import { RegexTester } from "@kumi/ui/regex-tester"

export default function RegexTesterDemo() {
  return (
    <RegexTester
      defaultPattern="\\bRUN_\\d+\\b"
      defaultText="Watch RUN_007 and RUN_013 before the 08:41 sync."
    />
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

- [`inline-diff`](#/docs/inline-diff) — Inline diff
- [`diff-timeline`](#/docs/diff-timeline) — Diff timeline
