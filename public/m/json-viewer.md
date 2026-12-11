# JSON viewer

Collapsible JSON tree with typed values. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/json-viewer
```

## Usage

```tsx
import { JsonViewer } from "@kumi/ui/json-viewer"

export default function JsonViewerDemo() {
  return (
    <JsonViewer
      title="Run payload"
      data={{
        run_id: "RUN_013",
        status: "running",
        agent: "planner",
        live: true,
        tokens: { input: 1284, output: 512 },
        targets: ["relay-07", "relay-12"],
      }}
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

- Arrays and objects expand and collapse with a grid-template-rows 0fr -> 1fr tween plus opacity; carets rotate and toggles tint on hover/focus/active. The example collapses and re-expands the root every 2.6s until touched.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`code-editor`](#/docs/code-editor) — Code editor
- [`error-stack-trace`](#/docs/error-stack-trace) — Error stack trace
