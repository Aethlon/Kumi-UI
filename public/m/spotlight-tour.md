# Spotlight Tour

A dimmed-backdrop step sequence with clickable progress dots, Back / Next / Done controls and skip support. Wrap it in a `relative` container (or fix it to the viewport with `className`).

## When to use

- Use it for modal product tours that walk several features in order.
- Do not use it for a single anchored tip — use Tour Popover or Coach Mark.

## Usage

```tsx
import { SpotlightTour } from "@kumi/ui/spotlight-tour"

<div className="relative">
  <SpotlightTour
    steps={[
      { title: "Find anything", description: "Search by name or id.", targetLabel: "search" },
      { title: "Approve with context", description: "Evidence travels with the run." },
    ]}
    onComplete={() => setOpen(false)}
    onSkip={() => setOpen(false)}
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ title; description?; targetLabel? }[]` | — | Ordered steps; empty renders nothing |
| `step` / `defaultStep` / `onStepChange` | `number` / `number` / `(step) => void` | — / `0` | Controlled (0-based) or uncontrolled index |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open) => void` | — / `true` | Visibility |
| `onComplete` | `() => void` | — | Done on the last step |
| `onSkip` | `() => void` | — | Skip button, X dismiss and Escape |
| `variant` / `size` | `"default" \| "brand"` / `"sm" \| "md"` | `"default"` / `"md"` | Card edge and width |
| `className` | `string` | — | Merged onto the backdrop |

## Variants

- `brand` — brand-tinted card edge.
- `sm` — narrower card for small panels.

## Accessibility

- `role="dialog"` labelled by the step title; progress dots are real buttons with per-step accessible names and `aria-current`.
- Escape closes (and reports a skip); focus rings stay visible on every control.
- The card pops in with an eased tween that collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep tours to 3–5 steps and name each target with `targetLabel`.
- Don't trap the tour open — always wire `onComplete`/`onSkip` to real state.
