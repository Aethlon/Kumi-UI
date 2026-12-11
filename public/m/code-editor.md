# Code editor

Editable code surface with gutter and line count. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/code-editor
```

## Usage

```tsx
import { CodeEditor } from "@kumi/ui/code-editor"

export default function CodeEditorDemo() {
  return (
    <CodeEditor
      filename="relay-card.tsx"
      defaultValue={'export function RelayCard() {\n  return <Status tone="live" />\n}'}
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

## Motion & touch

- The surface takes a visible `focus-within` ring (150ms eased) instead of removing the textarea outline silently; selection uses the brand wash.
- The textarea and gutter scroll together inside the card at 390px; the printed line/character count updates with edits (`data-lines` on the root).
- The example autoplays a calm 2.6s line-by-line build of the snippet, pauses on hover/focus, hands over permanently the moment the user types or clicks in, and stays static under `prefers-reduced-motion`.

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

- [`error-stack-trace`](#/docs/error-stack-trace) — Error stack trace
- [`api-playground`](#/docs/api-playground) — API playground
