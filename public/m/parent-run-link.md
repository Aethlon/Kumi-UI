# Parent Run Link

A full-width link row back to the run that spawned the current one: relation label, parent sigil and name, task, run-id badge, elapsed time, status pill and an up-right affordance.

## Motion

- The row eases background and border on hover/focus over 200ms, presses with `active:scale-[0.99]`, and the arrow nudges on hover and keyboard focus alike.
- The status pill colors tween when the parent state changes.
- Reduced motion drops the press scale and all transitions.

## When to use

- Use it at the top of a child run so operators can jump back to the parent.
- Do not use it for sibling navigation or breadcrumb trails (use `BreadcrumbTrail`).

## Install

```tsx
import { ParentRunLink } from "@kumi/ui/parent-run-link"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| parentName | string | — | Parent agent/operator name |
| parentRunId / parentStatus / elapsed | string / AgentPillStatus / string | — | Dotmatrix meta and status pill |
| href | string | — | When set, renders a real `<a>`; otherwise a `<button>` |
| relationLabel | string | "Spawned by" | Eyebrow label above the parent name |
| task | string | — | Optional parent task shown after the name |
| onOpen | () => void | — | Fires in button mode |

## Accessibility

- Accessible name is `"<relation> <parent>, run <id>"` in both modes.
- Keyboard operable as a native link/button with the shared focus ring.
- Motion is a snappy icon nudge only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do prefer `href` when the parent run has a URL so middle-click and copy-link work.
- Don't reuse it as a generic "back" button — the parent identity is the point.
