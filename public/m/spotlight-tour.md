# Spotlight Tour

A step sequence rendered as a Base UI `Dialog`: a dimmed backdrop, a labelled panel with clickable progress dots, Back / Next / Done controls and skip support. Focus is trapped while the tour is open and returned on close; `Escape` or a backdrop press ends it.

## When to use

- Use it for modal product tours that walk several features in order.
- Do not use it for a single anchored tip — use Coach Mark.

## Usage

```tsx
import { SpotlightTour } from "@kumi/ui/spotlight-tour"

<SpotlightTour
  steps={[
    { title: "Find anything", description: "Search by name or id.", targetLabel: "search" },
    { title: "Approve with context", description: "Evidence travels with the run." },
  ]}
  onComplete={() => setOpen(false)}
  onSkip={() => setOpen(false)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ title; description?; targetLabel? }[]` | — | Ordered steps; empty renders nothing |
| `step` / `defaultStep` / `onStepChange` | `number` / `number` / `(step) => void` | — / `0` | Controlled (0-based) or uncontrolled index |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open) => void` | — / `true` | Visibility |
| `onComplete` | `() => void` | — | Done on the last step |
| `onSkip` | `() => void` | — | Skip button, X dismiss, Escape and backdrop press |
| `variant` / `size` | `"default" \| "brand"` / `"sm" \| "md"` | `"default"` / `"md"` | Card edge and width |
| `className` | `string` | — | Merged onto the backdrop |

## Variants

- `brand` — brand-tinted card edge.
- `sm` — narrower card for small panels.

## Motion

- The backdrop fades with `s02-overlay-in` / `s02-overlay-out`; the panel uses `s02-menu-in` / `s02-menu-out`, and each step's content re-staggers with `s02-list-in` as the step changes.
- Exit runs on `--ease-exit` and is faster than the entrance. `prefers-reduced-motion: reduce` collapses everything to the instant end state.

## Accessibility

- `role="dialog"` labelled by the step title and described by its copy; Base UI traps `Tab` inside the panel and restores focus on close.
- Progress is a live, polite readout (`Step 02 / 05 · approvals`); progress dots are real buttons with per-step accessible names and `aria-current`, and `ArrowLeft` / `ArrowRight` move between steps.
- Every control has a visible focus ring and a 44px touch target; the panel sits above the safe area at 390px, caps at the viewport width and wraps its navigation without horizontal overflow.
- `Escape`, the backdrop, the X and Skip all report `onSkip`; Done reports `onComplete`.

## Do / Don't

- Do keep tours to 3–5 steps and name each target with `targetLabel`.
- Don't trap the tour open — always wire `onComplete`/`onSkip` to real state.
