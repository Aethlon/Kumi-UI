# Integration picker

Searchable, categorized integration list with connect actions and a detail tile. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/integration-picker
```

## Usage

```tsx
import { IntegrationPicker, type IntegrationPickerItem } from "@kumi/ui/integration-picker"

export default function IntegrationPickerDemo() {
  const [integrations, setIntegrations] = React.useState(INITIAL_INTEGRATIONS)

  return (
    <IntegrationPicker
      integrations={integrations}
      onConnect={(item, connected) => {
        setIntegrations((prev) =>
          prev.map((candidate) =>
            candidate.id === item.id
              ? { ...candidate, connected }
              : candidate,
          ),
        )
      }}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Landmarks and aria-current mark the active destination; menus and lists follow the ARIA authoring practices patterns.
- Keyboard order follows visual order; collapsed groups expose aria-expanded.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the navigation region; `↑ ↓ ← →` — Move between items where the pattern uses roving focus.

## Motion

- Rows, category chips and the connect button transition background/colour/transform over 150–200ms with `--ease-snappy`, with a visible press scale on chips and row buttons.
- The detail tile replays a short `s02-pop-in` whenever the selection changes, filtered rows stagger in with `s02-list-in`, and the connected count pops as it changes.
- The connected status dot uses `--rx-emerald` (colour is never alone: the printed word "Connected" / "Not connected" always accompanies it).
- Targets reach 44px on touch (rows and the search field are full height; chips and connect buttons grow below `sm`). `prefers-reduced-motion` collapses every tween to its end state.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`accordion`](#/docs/accordion) — Accordion
- [`breadcrumb`](#/docs/breadcrumb) — Breadcrumb
