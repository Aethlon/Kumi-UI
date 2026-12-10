# Tooltip

Short contextual label on hover or focus. Opens on hover after the provider delay and immediately on keyboard focus; Escape dismisses it.

## Installation

```bash
npx shadcn@latest add @kumi/tooltip
```

## Usage

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kumi/ui/tooltip"

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="More options" />}>
          <MoreHorizontalIcon />
        </TooltipTrigger>
        <TooltipContent>
          More options
          <Kbd>⌘M</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

## API

- `TooltipProvider` — `delay` (default `300`ms), `closeDelay`, `timeout`. One provider wraps any number of tooltips.
- `Tooltip` — `open`, `defaultOpen`, `onOpenChange`; controlled and uncontrolled use share the same API.
- `TooltipTrigger` — renders a `button` by default; pass `render` to attach the tooltip to your own focusable element.
- `TooltipContent` — `side`, `align`, `sideOffset`, `alignOffset`, `className`, plus native popup props.
- `className` on the content merges after the built-in classes.

## Accessibility

- The trigger is described by the popup through `aria-describedby`, and only while the popup is mounted. The tooltip itself carries `role="tooltip"`.
- Keyboard: `Tab` into the trigger opens it, `Escape` dismisses it. The tooltip never traps focus.
- Icon-only triggers keep their own `aria-label` for their name; the tooltip is the description, not a replacement for it.
- The popup wraps and stays inside the viewport at 390px (`max-w-[calc(100vw-1.5rem)]`, `sm:max-w-xs`).

## Motion

- Enter `s02-tooltip-in` (fade + 2px, 120ms, `--ease-smooth`), exit `s02-tooltip-out` (80ms, `--ease-exit`), driven by the primitive's `data-open` / `data-closed` state so the exit runs before unmount.
- The open delay comes from the provider (`delay`, default 300ms).
- `prefers-reduced-motion: reduce` collapses both to an instant state (token-layer guard).
- Eased tweens only — no spring physics.

## When to use

- A short hint for an icon or an unfamiliar control.
- Prefer a popover when the content is interactive or longer than a phrase.

## When not to use

- Never put buttons, links or form fields in a tooltip; use `tooltip-card` or a popover.
- Not for critical information: it is not reachable on touch.

## Related

- [`rich-tooltip`](#/docs/rich-tooltip) — titled tooltip with meta and shortcut
- [`hover-card`](#/docs/hover-card) — Hover card
