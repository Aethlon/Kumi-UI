# Tour Popover

A single-step tour popover with step meta, progress dots and Back / Next / Done / Skip controls.

## When to use

- Use it for short anchored walkthroughs where each step points at a different trigger.
- Do not use it for a modal sequence with a dimmed backdrop — use Spotlight Tour for that.

## Usage

```tsx
import { TourPopover } from "@kumi/ui/tour-popover"

<TourPopover
  currentStep={step}
  totalSteps={3}
  title={steps[step - 1].title}
  description={steps[step - 1].description}
  onNext={() => setStep((value) => value + 1)}
  onBack={() => setStep((value) => value - 1)}
  onDone={() => setOpen(false)}
  onSkip={() => setOpen(false)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` | `ReactNode` | — | Current step copy (caller swaps per step) |
| `currentStep` / `totalSteps` | `number` | — | 1-based step position; clamped for display |
| `onNext` | `() => void` | — | Advance (not called on the last step) |
| `onBack` | `() => void` | — | Renders the Back button; disabled on step 1 |
| `onDone` | `() => void` | — | Finish from the last step; the popover also closes |
| `onSkip` | `() => void` | — | Skip button + X dismiss |
| `nextLabel` / `doneLabel` / `backLabel` / `skipLabel` | `string` | `"Next"` / `"Done"` / `"Back"` / `"Skip tour"` | Button labels |
| `children` | `ReactNode` | `"Take the tour"` | Trigger content |
| `triggerLabel` / `dismissLabel` | `string` | — / `"Close tour"` | Accessible names for icon-only triggers |
| `side` / `align` / `sideOffset` | placement props | `"bottom"` / `"start"` / `8` | Anchoring |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open) => void` | — | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "tinted"` / `"sm" \| "md"` | `"default"` / `"md"` | Tinted panel edge for guided entry points |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `tinted` — brand-tinted panel edge.
- `sm` — narrower panel for cramped headers.

## Accessibility

- Built on the Base UI Popover: Escape and outside press close it, focus returns to the trigger.
- Progress dots are decorative (`aria-hidden`); the visible "Step X of Y" meta plus button labels carry the state.
- Motion is `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed` with `s02-list-in` content stagger; it collapses under `prefers-reduced-motion`.
- The panel caps at `max-w-[calc(100vw-1.5rem)]`, scrolls inside `max-h-[min(28rem,calc(100dvh-1.5rem))]`, and its controls grow to 44px on touch.

## Do / Don't

- Do drive `currentStep`/`title` from one steps array in the caller.
- Don't exceed ~5 steps per popover tour; split longer flows into Spotlight Tour.
