# Measure

Readable line-length wrapper with narrow, default, wide and full widths. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/measure
```

## Usage

```tsx
import { Measure } from "@/components/ui/measure"

export default function MeasureDemo() {
  const [size, setSize] = useState<Size>("default")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Measure size={size}>
        <p className="text-sm font-normal text-muted-foreground">
          Measure keeps long-form text at a readable line length. The default 42rem column lands
          near 66 characters — the range where return sweeps stay easy and paragraphs feel calm
          instead of breathless.
        </p>
      </Measure>
      <div className="flex flex-wrap items-center gap-2">
        {SIZES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {LABELS[size]}
        </span>
      </div>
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

- `max-width` is a layout property: the column snaps between sizes and the copy crossfades (`s02-pop-in` on keyed content in the example) instead of tweening the box.
- Controls carry hover, pressed (`active:scale-[0.98]`) and focus-visible states; they are 44px tall on touch screens.
- The example autoplays a calm size loop that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`meta-row`](#/docs/meta-row) — Meta row
- [`note`](#/docs/note) — Note
