# Workspace Panel

A workspace summary: name, slug and plan, member/project/storage telemetry, a storage meter, an avatar group with overflow count, and a member roster with roles. Invite and member-open actions are optional callbacks.

## When to use

- Use it in workspace sidebars, settings headers and run context panels.
- Do not use it to switch workspaces (use `WorkspaceSwitcher`) or edit membership.

## Install

```tsx
import { WorkspacePanel } from "@kumi/ui/workspace-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Workspace display name |
| slug / plan | string | — | Dotmatrix slug and plan badge |
| members | WorkspacePanelMember[] | [] | `id`, `name`, `role`, optional `initials`; first 5 render, rest collapse to `+N` |
| projects | number | — | Projects telemetry cell |
| storageUsed / storageTotal | string | — | Storage telemetry; when both contain a number a meter renders the used/total ratio |
| onInvite | () => void | — | Renders the Invite button |
| onOpenMember | (member) => void | — | Member rows become buttons when set |

## Motion

- Member and project counts tween to their next value (320ms ease-out) instead of snapping; the value itself is always rendered for SSR and reduced motion.
- The storage meter grows once on mount (`@starting-style`) and transitions its fill (500ms `--ease-smooth`) whenever the quota changes.
- Telemetry cells and roster rows stagger in once on mount (`s02-list-in`, ≤290ms). New avatars and the overflow count fade in on change.
- `+N MORE` reveals the remaining roster inline with a `grid-template-rows: 0fr → 1fr` + opacity tween (450ms `--ease-smooth`); the collapse runs before the rows leave the reading order.

## Accessibility

- The avatar group is labelled with the member count; initials are decorative text inside labelled buttons.
- Member rows are native buttons (disabled when no handler) with 44px touch targets, visible focus rings and an active press state.
- The storage meter is `role="meter"` with `aria-valuenow` / `aria-valuetext`; the numeric text stays in the telemetry strip.
- The roster toggle is a real button with `aria-expanded` / `aria-controls`; collapsed rows are `inert` and hidden from assistive technology.
- Long member lists scroll inside the reveal (`overscroll-contain`); names and roles truncate so nothing overflows at 390px.
- Every transition collapses under `prefers-reduced-motion`, and staggered lists render their final state.

## Do / Don't

- Do pass real roles — dotmatrix role labels are how operators scan seniority.
- Don't exceed ~8 initial members in fixtures; the overflow count is the design.
