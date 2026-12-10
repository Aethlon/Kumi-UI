# Masonry Grid

Variable-height items in balanced CSS columns that scale from two to four columns. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/masonry-grid
```

## Usage

```tsx
import { MasonryGrid } from "@/components/ui/masonry-grid"

export default function MasonryGridExample() {
  const [columns, setColumns] = useState<"2" | "3" | "4">("3")
  const [count, setCount] = useState(5)

  return (
    <div className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        {(["2", "3", "4"] as const).map((value) => (
          <Button key={value} size="sm" variant={columns === value ? "default" : "outline"} aria-pressed={columns === value} onClick={() => setColumns(value)}>
            {value} columns
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={() => setCount((value) => Math.min(heights.length, value + 1))} disabled={count >= heights.length}>
          Add card
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount((value) => Math.max(1, value - 1))} disabled={count <= 1}>
          Remove card
        </Button>
      </div>
      <MasonryGrid columns={columns} gap="md">
        {heights.slice(0, count).map((lines, index) => (
          <div key={index} className="rounded-lg border border-border/35 bg-card p-3 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/50">
            <p className="text-sm font-normal text-foreground">Card {index + 1}</p>
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              {"Variable-height masonry content. ".repeat(lines)}
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">H-{lines * 12}PX</p>
          </div>
        ))}
      </MasonryGrid>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {count} CARDS / {columns} COLUMNS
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

- Items stagger in once on mount (`s02-list-in`, ≤300ms) and new items animate in as they are added; reduced motion renders the final state instantly.
- Card hover tweens background and border only (150ms `--ease-snappy`); controls carry press feedback and focus rings.
- The example autoplays a calm card-growth loop that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`measure`](#/docs/measure) — Measure
- [`meta-row`](#/docs/meta-row) — Meta row
