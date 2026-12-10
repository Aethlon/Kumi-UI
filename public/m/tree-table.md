# Tree Table

Hierarchical expandable rows with depth indent and expand-all controls. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/tree-table
```

## Usage

```tsx
import { TreeTable, type TreeTableNode } from "@/components/ui/tree-table"


const NODES: TreeTableNode[] = [
  {
    id: "hall-a",
    label: "Hall A",
    values: { kind: "Area", devices: "12" },
    children: [
      {
        id: "oven",
        label: "Reflow oven M2",
        values: { kind: "Device", devices: "\u2014" },
        children: [
          { id: "zones", label: "Heating zones", values: { kind: "Subsystem", devices: "8" } },
          { id: "belt", label: "Conveyor belt", values: { kind: "Subsystem", devices: "1" } },
        ],
      },
      { id: "press", label: "Press station 9", values: { kind: "Device", devices: "\u2014" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    values: { kind: "Area", devices: "7" },
    children: [{ id: "lathe", label: "Lathe spindle S2", values: { kind: "Device", devices: "\u2014" } }],
  },
    // …
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.
- Status is always paired with text — a dot or bar alone is not accessible.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move to interactive cells and controls.

## Motion

- Row hovers and value changes transition colors at duration-micro; numbers never animate layout.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Micro-interactions

- Expand toggles and Expand all / Collapse all are 44px touch targets on small screens with press polish (`active:scale-[0.98]`, 120ms); child-count badges pop when the count changes, and newly revealed rows fade in (`s02-overlay-in`, collapsed instantly under reduced motion).
- Holding a toggle for 500ms (filling brand bar; drift/Escape cancels) expands that whole subtree — the visible Expand all button does the same job globally, and Shift+F10 on the focused toggle fires the subtree expansion from the keyboard.
- The example cycles expansion through deterministic stages every 2.8s, pausing on hover/focus and stopping permanently on first toggle; no loop under reduced motion.

## Related

- [`uptime-strip`](#/docs/uptime-strip) — Uptime Strip
- [`usage-bar`](#/docs/usage-bar) — Usage Bar
