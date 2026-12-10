# Resizable

Split pane layout with draggable and keyboard-accessible divider. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/resizable
```

## Usage

```tsx
import { Resizable } from "@/components/ui/resizable"

export default function ResizableDemo() {
  return (
    <Resizable
      left={
        <p className="text-xs leading-relaxed text-muted-foreground">
          Trace tree and file diff index. Drag divider or press Left / Right arrows.
        </p>
      }
      right={
        <p className="text-xs leading-relaxed text-muted-foreground">
          Inspector payload view. Double-click or press Enter on divider to collapse pane A.
        </p>
      }
    />
  )
}
```

## API

- `left` / `right` — ReactNode. Content for pane A and pane B.
- `defaultSplit` — number (42). Uncontrolled initial size of pane A, as a percentage.
- `split` / `onSplitChange` — controlled size of pane A and its change callback (drag, keyboard or collapse).
- `minSplit` / `maxSplit` — number (20 / 80). Clamp for pane A.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- The divider is a focusable `role="separator"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext`; its orientation follows the layout (vertical beside two columns, horizontal when stacked at 390px).
- Keyboard: `ArrowLeft` / `ArrowRight` (or `ArrowUp` / `ArrowDown` when stacked) move the split, `Shift` moves in larger steps, `Home` / `End` jump to the limits, `Enter` collapses and restores pane A.
- The divider carries a 44px invisible hit strip on touch screens; pane A is `inert` and hidden from assistive tech while collapsed.
- Focus-visible ring (ring-3, ring/50) is never removed.

## Motion

- Dragging tracks the pointer 1:1 with no transition; keyboard moves and collapse tween on `--ease-smooth` (200ms).
- Micro-interactions use ease-snappy (250ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; the divider still works at its end state.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`tips-panel`](#/docs/tips-panel) — Tips panel
- [`aspect-ratio`](#/docs/aspect-ratio) — Aspect ratio
