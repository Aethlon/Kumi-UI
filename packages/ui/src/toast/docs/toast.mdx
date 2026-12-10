# Toast

Transient notifications built on the Base UI toast manager. The viewport is a polite live region; errors are promoted to high priority so Base UI mirrors them into an assertive `role="alert"` region. Hovering or focusing the viewport pauses every auto-dismiss timer.

## Installation

```bash
npx shadcn@latest add @kumi/toast
```

## Usage

```tsx
import { Toaster, toast } from "@kumi/ui/toast"

// Mount once at the app root:
<Toaster />

// Fire from anywhere:
toast.add({
  title: "Deploy complete",
  description: "REV 2.4.0 is live on the grid.",
  type: "success",
})
```

## API

Parts: `ToastProvider`, `ToastPortal`, `ToastViewport`, `Toast`, `ToastContent`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose`.

| Export | Description |
| --- | --- |
| `Toaster` | Provider + portal + viewport + list. Props: `children`, `toastManager`, `limit` (default `2`), `timeout` |
| `toast` | Global manager. `add({ title, description?, type?, priority?, timeout?, actionProps? })`, `update`, `close`, `promise` |
| `createToastManager` / `useToastManager` | Create a local manager / read the nearest provider's toasts |
| `toast.add` | `type: "error"` defaults to `priority: "high"` (assertive); an explicit `priority` always wins |

## Motion

- Toast content enters with `s02-menu-in` and exits with `s02-menu-out`, keyed off the Base UI root's `data-starting-style` / `data-ending-style`; the stack offsets and scales behind the frontmost toast.
- Exit accelerates on `--ease-exit`. `prefers-reduced-motion: reduce` collapses both to the instant end state.

## Accessibility

- The viewport is `aria-live="polite"` with `aria-atomic="false"`; high-priority toasts render in a visually hidden assertive `role="alert"` region.
- `F6` focuses the viewport; `Tab` / `Shift+Tab` move through toast controls and restore focus when leaving. Timers pause while hovered or focused.
- The close button is a 44px target with an accessible name; actions are real buttons.
- At 390px toasts span the width minus margins, sit above `env(safe-area-inset-bottom)`, cap at two stacked, and wrap long copy without horizontal overflow.

## When to use

- Short-lived confirmations and non-blocking errors that do not need a decision.
- For a decision, use Alert Dialog; for a persistent status, use an Inline Banner.
