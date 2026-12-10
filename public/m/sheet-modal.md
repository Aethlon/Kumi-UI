# Sheet modal

Edge sheet modal composed on the shipped `Sheet` primitive. Defaults to a
bottom sheet — the mobile pattern — with a header, scrollable body and
optional footer actions.

## Install

```tsx
import { SheetModal } from "@kumi/ui/sheet-modal"
```

## Usage

```tsx
<SheetModal title="Share relay" meta="REL-0420 / link">
  <p>kumi.example/r/rel-0420</p>
</SheetModal>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | boolean | — | Controlled / uncontrolled state |
| `onOpenChange` | `(open: boolean) => void` | — | Open-state callback |
| `triggerLabel` | string \| null | `"Open sheet"` | Built-in trigger; `null` renders none |
| `title` / `description` | ReactNode | required / — | Header copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `footer` | ReactNode | Close button | Footer slot |
| `side` | `top \| right \| bottom \| left` | `bottom` | Edge the sheet attaches to |
| `showCloseButton` | boolean | `true` | Built-in close button |
| `size` | `sm \| default \| lg` | `default` | Sheet max height |

## Accessibility

Role `dialog` with focus trap (Sheet/Base UI); Esc and overlay click
close it. A bottom sheet spans the full width at 390px — keep the footer
actions reachable with one thumb.

## Do / don't

- Do use for short share/export/action flows on mobile layouts.
- Don't use for multi-step forms — use `WizardDialog`.
