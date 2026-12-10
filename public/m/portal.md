# Portal

Renders children into a DOM node outside the current React tree (default `document.body`) via `createPortal`, escaping overflow and stacking contexts.

## Installation

```tsx
import { Portal } from "@kumi/ui/portal"
```

## Usage

```tsx
{open ? (
  <Portal target="#portal-host">
    <div className="fixed ...">Toast</div>
  </Portal>
) : null}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `Element \| DocumentFragment \| null` | - | Explicit host node (wins over `target`) |
| `target` | string | `document.body` | CSS selector for the host |
| `disabled` | boolean | `false` | Render inline instead of portalling |
| `variant` | `"default" \| "block"` | `"default"` | Host wrapper display (`contents` vs `block`) |
| `className` | string | - | Merged onto the host wrapper |

## A11y

- Portalling changes DOM order, not focus order logic: move focus intentionally (see Focus Scope) when opening modal content.
- SSR-safe: renders nothing until mounted, then attaches to the resolved host.

## Do / Don't

- Do portal toasts, dialogs, and popovers that must escape `overflow:hidden` ancestors.
- Don't portal ordinary in-flow layout content; it breaks reading order for assistive tech.
