# Aspect ratio

Locks content to a fixed width-to-height ratio. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/aspect-ratio
```

## Usage

```tsx
import { AspectRatio, type AspectRatioPreset } from "@kumi/ui/aspect-ratio"

export default function AspectRatioDemo() {
  const [preset, setPreset] = React.useState<AspectRatioPreset>("16/9")
  const active = PRESETS.find((option) => option.value === preset) ?? PRESETS[0]
  const [numerator, denominator] = active.value.split("/")

  return (
    <div className="mx-auto grid w-full max-w-sm justify-items-center gap-4">
      <SegmentedControl
        size="sm"
        options={PRESETS}
        value={preset}
        onValueChange={(value) => {
          if (PRESETS.some((option) => option.value === value)) {
            setPreset(value as AspectRatioPreset)
          }
        }}
      />
      <AspectRatio
        preset={preset}
        className="flex w-full items-center justify-center rounded-xl bg-muted"
      >
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {numerator} / {denominator}
        </span>
      </AspectRatio>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        RATIO / {active.label} · {(Number(numerator) / Number(denominator)).toFixed(2)} : 1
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

- The box itself resizes instantly (aspect-ratio is not animatable); the ratio label inside re-keys and reveals over 200ms (`s02-reveal`, ease-smooth) so the change is legible.
- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- The living example autoplays the preset every ~2.6s: it pauses on hover/focus, hands over permanently on the first interaction, and stays static under `prefers-reduced-motion`.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`status-indicator`](#/docs/status-indicator) — Status indicator
- [`carousel`](#/docs/carousel) — Carousel
