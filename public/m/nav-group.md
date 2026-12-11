# Nav Group

A collapsible section for grouped navigation: a dotmatrix uppercase label, optional badge, and a rotating chevron. Expansion rotates the chevron with an eased tween and collapses cleanly under `prefers-reduced-motion`.

## Installation

```bash
npx shadcn@latest add @kumi/nav-group
```

## Usage

```tsx
import { NavGroup } from "@kumi/ui/nav-group"
import { Folder } from "@phosphor-icons/react"

<NavGroup label="Library" icon={<Folder weight="light" />} badge={3} defaultOpen>
  {/* link rows */}
</NavGroup>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | — | Heading inside the trigger button |
| `icon` | ReactNode | — | Leading icon, decorative |
| `badge` | ReactNode | — | Count in a `Badge` beside the label |
| `open` | boolean | — | Controlled open state |
| `defaultOpen` | boolean | `false` | Initial state when uncontrolled |
| `onOpenChange` | `(open: boolean) => void` | — | Toggle callback |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Trigger/content spacing |
| `className` | string | — | Merged after component classes |

All other `<div>` attributes pass to the root.

## Accessibility

- The trigger is a real `<button>` with `aria-expanded` and `aria-controls`; the content region is labelled by the trigger.
- Closed groups unmount their content, so hidden links leave the tab order.
- Visible `focus-visible` ring on the trigger; `Enter`/`Space` toggle natively.

## Motion

- The group content reveals through a `grid-template-rows: 0fr -> 1fr` tween (300ms, ease-smooth) and is inert while closed; the trigger is a 44px target with an eased press state.

## Do / Don't

- Do keep one `NavGroup` per logical section of a drawer or sidebar.
- Don't nest interactive controls inside the trigger — put them in the content.
- Don't use it for tabs or accordions that must show exactly one open section; manage `open` yourself if you need that.
