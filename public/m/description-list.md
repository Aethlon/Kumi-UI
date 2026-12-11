# Description list

Key-value rows for detail panels. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/description-list
```

## Usage

```tsx
import { DescriptionItem, DescriptionList } from "@kumi/ui/description-list"

export default function DescriptionListDemo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
      <DescriptionList>
        <DescriptionItem label="Relay">RELAY-0420</DescriptionItem>
        <DescriptionItem label="State">ACTIVE</DescriptionItem>
        <DescriptionItem label="Throttle">62%</DescriptionItem>
        <DescriptionItem label="Updated">
          <span className="font-dotmatrix">08:41:32</span>
        </DescriptionItem>
      </DescriptionList>
    </div>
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

## Related

- [`banner`](#/docs/banner) — Banner
- [`notification-center`](#/docs/notification-center) — Notification center

## Interaction upgrade

- Items tween colours on hover and wrap safely at 390px (`min-w-0`, `break-words`). The example autoplays a 2.6s state/throttle snapshot cycle, pauses on hover/focus, and stays static under reduced motion.
