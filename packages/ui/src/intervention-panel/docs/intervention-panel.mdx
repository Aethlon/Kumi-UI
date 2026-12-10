# Intervention Panel

Operator controls for a live agent run: pause or resume the run, attach a note for the next step, or stop it outright. State is shown in text (Running, Paused, Waiting for you, Editing note), never by colour alone.

## Installation

```bash
npx shadcn@latest add @kumi/intervention-panel
```

## Usage

```tsx
import { InterventionPanel } from "@kumi/ui/intervention-panel"

<InterventionPanel
  title="Deploy relay"
  stepLabel="STEP 3 OF 8 · FETCH_TELEMETRY"
  defaultNote="Throttle writes above 80% fan-out."
  onPause={() => pauseRun()}
  onResume={() => resumeRun()}
/>
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Run intervention"` | Panel heading |
| `description` | `string` | `—` | Supporting line under the heading |
| `state` | `"running" \| "paused" \| "waiting"` | `—` | Controlled run state; omit for uncontrolled behaviour |
| `defaultState` | `InterventionState` | `"running"` | Initial state when uncontrolled |
| `stepLabel` | `string` | `—` | Current step telemetry, e.g. `STEP 3 OF 8` |
| `note / defaultNote` | `string` | `—` | Operator note; controlled via `note` or seeded with `defaultNote` |
| `disabled` | `boolean` | `false` | Disables every control while a transition is settling |
| `onPause / onResume / onStop` | `() => void` | `—` | Fired by the matching control |
| `onSaveNote` | `(note: string) => void` | `—` | Fired with the trimmed editor contents on save |
| `onStateChange` | `(state) => void` | `—` | Fired on every internal state transition |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

All controls are real buttons with visible `focus-visible` rings and `aria-label` text from their visible labels. Status changes are announced through an `aria-live="polite"` region, and the badge always carries the status in words. The note editor is a labelled `<textarea>`; Escape behaviour is left to the host dialog if one wraps the panel.

## Motion

- The note editor reveals inline with `grid-template-rows: 0fr → 1fr` plus opacity (`--duration-layout`, `--ease-smooth`), driven by the editing state; it stays mounted and is `inert` while closed, so focus and height animate instead of snapping.
- The status dot and badge tween their tone on every transition (`200ms`, `--ease-snappy`); the dot breathes calmly only while running, and the step label replays a short pop when it changes.
- Buttons keep 44px targets on touch and compress from `sm:` up. All motion collapses under `prefers-reduced-motion`; no spring physics, no looping decoration.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
