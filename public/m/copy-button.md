# Copy button

Clipboard button that morphs copy to check, then resets. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/copy-button
```

## Usage

```tsx
import { CopyButton } from "@kumi/ui/copy-button"

// One button at a time: a variant switcher below it picks the
// variant / size applied to the single CopyButton.
const PRESETS = [
  { value: "outline", label: "Outline", text: "npm install @kumi/ui", variant: "outline", size: "default" },
  { value: "secondary", label: "Secondary", text: "AETHLON-02 / REV 2.4.0", variant: "secondary", size: "default" },
  { value: "ghost", label: "Ghost · sm", text: "skipped telemetry", variant: "ghost", size: "sm", buttonLabel: "Copy payload", copiedLabel: "Payload copied" },
  { value: "icon", label: "Icon only", text: "icon-only copy", variant: "outline", size: "icon", buttonLabel: "" },
] as const

export default function CopyButtonDemo() {
  const [active, setActive] = React.useState(PRESETS[0])
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-center gap-4">
      <CopyButton
        key={active.value}
        variant={active.variant}
        size={active.size}
        text={active.text}
        label={"buttonLabel" in active ? active.buttonLabel : undefined}
        copiedLabel={"copiedLabel" in active ? active.copiedLabel : undefined}
        {...(active.value === "icon" ? { "aria-label": "Copy snippet" } : {})}
        onCopy={() => setLastCopied(active.text)}
      />
      <div role="group" aria-label="CopyButton variant">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            type="button"
            aria-pressed={preset.value === active.value}
            onClick={() => setActive(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {lastCopied ? `LAST: ${lastCopied}` : "NOTHING COPIED YET"}
      </p>
    </div>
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

- [`theme-toggle`](/docs/theme-toggle) — Theme toggle
- [`tilt-card`](/docs/tilt-card) — Tilt card
