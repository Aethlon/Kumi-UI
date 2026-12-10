# Floating panel

Non-modal floating panel composed on the shipped `Popover` primitive.
Anchored to its trigger at a chosen corner; the page behind it stays
interactive. Esc and outside clicks close it (Base UI).

## Install

```tsx
import { FloatingPanel } from "@kumi/ui/floating-panel"
```

## Usage

```tsx
<FloatingPanel
  title="Relay RELAY-0420"
  meta="REL-0420 / live"
  corner="bottom-right"
>
  <p>Live summary…</p>
</FloatingPanel>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open panel"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | — | Footer slot |
| `corner` | `bottom-right \| bottom-left \| top-right \| top-left` | `bottom-right` | Anchor corner |
| `showCloseButton` | boolean | `true` | Built-in close button |
| `size` | `sm \| default \| lg` | `default` | Panel width |

## Accessibility

Non-modal (`role="dialog"`, `aria-modal="false"` semantics from Popover):
Esc and outside press close, focus is not trapped or stolen, and the title
wires the accessible name. The panel is capped at
`max-w-[calc(100vw-1.5rem)]`, scrolls internally when long, and its close
control keeps a 44px hit area. Motion is the Popover's shipped eased
entrance/exit driven by `data-open`/`data-closed`, collapsing under
`prefers-reduced-motion`.

## Do / don't

- Do use for glanceable context next to the control that opened it.
- Don't put blocking confirmation flows here — use `ConfirmDialog`.
