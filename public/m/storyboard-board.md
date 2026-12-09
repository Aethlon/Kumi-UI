# Storyboard board

A horizontal board of numbered shot frames joined by arrows, with camera and duration labels and a dashed add-shot cell. The track scrolls horizontally on small screens.

## Installation

```bash
npx shadcn@latest add @kumi/storyboard-board
```

## Usage

```tsx
import { StoryboardBoard } from "@kumi/ui/storyboard-board"

export default function Demo() {
  return (
    <StoryboardBoard
      defaultShots={[
        { id: "s1", title: "Establishing wide", camera: "Wide", duration: "0:06", tone: "sky" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shots` / `defaultShots` | `StoryboardShot[]` | `[]` | Controlled or initial shots |
| `selectedId` / `defaultSelectedId` | string \| null | `null` | Selected panel |
| `onSelectShot` | `(shot) => void` | — | Fired when a panel is clicked |
| `onAddShot` | `(shot) => void` | — | Fired with the appended shot |
| `onShotsChange` | `(shots) => void` | — | Fired for uncontrolled boards |
| `hideAddShot` | boolean | `false` | Hide the dashed cell |

## Accessibility

- Panels are native buttons with `aria-pressed` and a spoken label ("Shot 2: Mara enters"); selection is a brand ring plus pressed state, not colour alone.
- Arrows and frame artwork are decorative; shot count and total runtime appear as mono badges.
- The add-shot cell is a labelled button with a dashed border and visible focus ring.

## When to use

- Storyboarding, shot planning and video-generation sequencing.

## When not to use

- Kanban workflows — use a board with columns instead.
