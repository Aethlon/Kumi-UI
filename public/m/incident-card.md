# Incident Card

An incident summary: severity (SEV-1…SEV-4) and status badges, started-at and elapsed meta in dotmatrix, a one-line summary, and the responder roster as avatars.

## Installation

```bash
npx shadcn@latest add @kumi/incident-card
```

## Usage

```tsx
import { IncidentCard } from "@kumi/ui/incident-card"

return (
  <IncidentCard
    title="Elevated 5xx on checkout API"
    severity="sev2"
    status="investigating"
    startedAt="08:42"
    duration="24m"
    summary="Error budget burning at 3× the alert threshold."
    responders={[
      { id: "ana", name: "Ana Ruiz", initials: "AR", role: "Incident lead" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Incident title. |
| `severity` | `IncidentSeverity` | — | `sev1` … `sev4`. |
| `status` | `IncidentStatus` | — | `investigating` / `identified` / `monitoring` / `resolved`. |
| `startedAt` | `string` | — | Start time label, dotmatrix. |
| `duration` | `string` | — | Elapsed label, dotmatrix. |
| `summary` | `string` | — | One-line summary. |
| `responders` | `IncidentResponder[]` | `[]` | `id`, `name`, `initials`, `role?`. |
| `children` | `ReactNode` | — | Footer under the responder row. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Severity and status are printed words; responder names are listed as text under the avatar group, which is labelled with the full roster.

## Motion

- Severity/status badges and the siren tile tween their tone (`200ms`, `--ease-snappy`) as an incident changes state; a critical unresolved SEV-1 siren breathes calmly (it stops when resolved or under reduced motion).
- Started-at/duration stamps and the status word replay a short pop when they change; the summary and responder roster reveal once on mount.
- No looping decoration; every entrance collapses to its end state under `prefers-reduced-motion`.

## When to use

- Incident dashboards, status pages, and on-call queues.

## When not to use

- Transient ops alerts — use `alert-card-pro`.
