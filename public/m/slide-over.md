# Slide over

Edge slide-over panel composed on the shipped `Sheet` primitive, with a
header, scrollable body and optional footer. Defaults to the right edge.

## Install

```tsx
import { SlideOver } from "@kumi/ui/slide-over"
```

## Usage

```tsx
<SlideOver title="Relay details" meta="REL-0420 / v3">
  <p>Configuration snapshot…</p>
</SlideOver>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open details"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | Close button | Footer slot |
| `side` | `right \| left` | `right` | Edge the panel slides from |
| `showCloseButton` | boolean | `true` | Built-in close button |
| `size` | `sm \| default \| lg` | `default` | Panel width |

## Accessibility

Role `dialog` with focus trap (Sheet/Base UI); Esc and overlay click close
it. At 390px the panel takes three quarters of the viewport width, scrolls
internally and locks page scroll. The footer clears
`max(1rem, env(safe-area-inset-bottom))` and the close button keeps a 44px
hit area.

## Do / don't

- Do use for detail views next to a list that stays interactive behind it.
- Don't use as a marketing modal — that is `Modal`.
