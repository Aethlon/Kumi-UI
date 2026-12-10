# Chip

Removable or selectable label with a soft fill. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/chip
```

## Usage

```tsx
import { Chip } from "@kumi/ui/chip"

export default function ChipDemo() {
  const [tags, setTags] = useState(["telemetry", "grid", "relay-0420"])
  const [pinned, setPinned] = useState(true)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip variant="brand" selected={pinned} onRemove={() => setPinned(false)}>
        pinned
      </Chip>
      {tags.map((tag) => (
        <Chip key={tag} onRemove={() => setTags((t) => t.filter((x) => x !== tag))}>
          {tag}
        </Chip>
      ))}
      <Chip variant="outline">outline</Chip>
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

- [`avatar`](#/docs/avatar) — Avatar
- [`separator`](#/docs/separator) — Separator

## Micro-interactions

- Press (removable chips): scale(0.98) over 120ms snappy; variant and selected changes transition background/color over the same token. `data-pressing` / `data-selected` expose the state.
- Long press: holding a removable chip for 500ms fills a progress bar (`data-pressing`), then arms an inline "Remove?" confirm (`data-long-press-armed`). The hold never deletes. Movement beyond 8px, pointer leave/cancel, release early, or Escape cancels.
- Equivalents: the visible x button removes directly (expanded hit area). With the chip focused, Shift+F10 / ContextMenu arms, Delete confirms, and Escape cancels.
- Reduced motion collapses all of the above to instant end states.