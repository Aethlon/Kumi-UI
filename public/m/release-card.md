# Release Card

A version announcement card: dotmatrix version and release date, channel and status badges, short highlights, and a release-notes link.

## Installation

```bash
npx shadcn@latest add @kumi/release-card
```

## Usage

```tsx
import { ReleaseCard } from "@kumi/ui/release-card"

return (
  <ReleaseCard
    title="Kumi UI"
    version="v2.4.1"
    channel="stable"
    status="latest"
    releasedAt="Dec 10, 2026"
    highlights={["Faster registry builds"]}
    notesHref="/releases/v2.4.1"
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Release"` | Product heading. |
| `version` | `string` | — | Version string, dotmatrix. |
| `channel` | `ReleaseChannel` | `"stable"` | `stable` / `beta` / `nightly`. |
| `status` | `ReleaseStatus` | `"latest"` | `latest` / `outdated` / `draft`. |
| `releasedAt` | `string` | — | Release date label, dotmatrix. |
| `highlights` | `string[]` | `[]` | Bullet highlights. |
| `notesHref` | `string` | — | Release-notes link target; omit to hide. |
| `notesLabel` | `string` | `"Release notes"` | Link label. |
| `children` | `ReactNode` | — | Footer under the highlights. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Channel and status are printed words; the notes link keeps a visible focus ring.

## Motion

- Highlights cascade in once on mount (`s02-list-in`, ≤ 290ms); the version re-enters with a short eased rise when it changes.
- The status dot and badge tone tween on change, and the notes link lifts its arrow on hover with an `--ease-snappy` tween plus a press settle.
- The bundled example autoplays a calm 2.6s loop of the status change, pauses on hover/focus, hands over once you interact, and stays static under `prefers-reduced-motion`.

## When to use

- Changelog feeds, update prompts, and release dashboards.

## When not to use

- Live deploy state — use `deploy-card`.
