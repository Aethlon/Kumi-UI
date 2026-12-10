# Agent Gallery Grid

Visual cards for a fleet showcase: a tonal plate with a large sigil and pinned status pill, then name, tagline and a dotmatrix footer.

## When to use

- Use it for gallery/showcase surfaces where each agent gets a visual identity moment.
- Use `AgentGrid` for uniform fleet tiles and `AgentCardGrid` when task/progress detail matters more than the plate.

## Install

```tsx
import { AgentGalleryGrid } from "@kumi/ui/agent-gallery-grid"
```

## Usage

```tsx
<AgentGalleryGrid
  title="Gallery"
  onOpen={(agent) => open(agent.id)}
  agents={[
    { id: "atlas", name: "Atlas", role: "Indexer", tagline: "Maps every source.", meta: "RUN #A013F", status: "running" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agents` | `AgentGalleryItem[]` | — | `{ id, name, role?, tagline?, model?, meta?, status?, tone? }` per card |
| `title` | `string` | — | Header; count renders as dotmatrix metadata |
| `label` | `string` | `title` / `"Agents"` | Accessible grid label |
| `emptyLabel` | `string` | `"No agents yet"` | Empty-state message |
| `onOpen` | `(agent) => void` | — | Adds an "Open" footer button per card |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome or transparent cards |
| `children` | `ReactNode` | — | Custom grid content |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-gallery-grid`, `agent-gallery-card`, `agent-gallery-plate`, `agent-gallery-empty`.

## Accessibility

- Cards are `article`s labelled by agent name; the only control is the labelled "Open" button.
- Status is text in the pill pinned to the plate, never colour alone.
- Hover lift is disabled under `prefers-reduced-motion`.

## Motion

- Cards stagger in once, lift on hover, and scale their sigils gently; status pills pop when a status changes.
- Hover lift and transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep taglines to two lines — they clamp.
- Don't use the plate for data; telemetry lives in the footer.
