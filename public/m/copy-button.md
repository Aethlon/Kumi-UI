# Copy button

Clipboard button that morphs copy to check, then resets. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/copy-button
```

## Usage

```tsx
import { CopyButton } from "@kumi/ui/copy-button"

export default function CopyButtonDemo() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton
          text="npm install @kumi/components"
          onCopy={() => setLastCopied("npm install @kumi/components")}
        />
        <CopyButton
          variant="secondary"
          text="AETHLON-02 / REV 2.4.0"
          onCopy={() => setLastCopied("AETHLON-02 / REV 2.4.0")}
        />
        <CopyButton
          variant="ghost"
          size="sm"
          text="skipped telemetry"
          label="Copy payload"
          copiedLabel="Payload copied"
          onCopy={() => setLastCopied("skipped telemetry")}
        />
        <CopyButton
          variant="outline"
    // …
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`theme-toggle`](#/docs/theme-toggle) — Theme toggle
- [`tilt-card`](#/docs/tilt-card) — Tilt card
