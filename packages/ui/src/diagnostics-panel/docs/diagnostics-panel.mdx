# Diagnostics panel

Errors, warnings and infos with file locations. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/diagnostics-panel
```

## Usage

```tsx
import { DiagnosticsPanel } from "@kumi/ui/diagnostics-panel"

export default function DiagnosticsPanelDemo() {
  return (
    <DiagnosticsPanel
      diagnostics={[
        { severity: "error", message: "Property 'accent' does not exist on type 'Theme'", file: "settings.tsx", line: 42 },
        { severity: "warning", message: "Unused import 'useMemo'", file: "App.tsx", line: 7 },
        { severity: "info", message: "Deprecated prop 'variant' — use 'tone'", file: "panel.tsx", line: 18 },
      ]}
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

- [`json-viewer`](#/docs/json-viewer) — JSON viewer
- [`code-editor`](#/docs/code-editor) — Code editor

## Interaction notes

- Rows stagger in once on mount (s02-list-in) and the panel rises with s02-dialog-in; severity colour lives on the glyph while a printed severity word is available to assistive tech. The example cycles error/warning/info and clean diagnostic sets every 2.6s, pausing on hover/focus and staying static under reduced motion.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
