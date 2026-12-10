# Canvas Board

A dotted canvas surface that holds positioned, selectable nodes with a live
selection readout — for node maps, stage layouts and route sketches.

## When to use

- Use it to place nodes on a 20px dot grid and track which node is selected.
- Do not use it as a general card or form layout; use `Card` or a stack/grid
  layout instead.

## Install

```tsx
import { CanvasBoard, CanvasBoardNode } from "@kumi/ui/canvas-board"
```

## Usage

```tsx
<CanvasBoard label="Canvas / 01" meta="3 NODES">
  <CanvasBoardNode nodeId="RELAY-A" label="Relay A" x={6} y={8} />
  <CanvasBoardNode nodeId="RELAY-B" label="Relay B" x={38} y={36} />
</CanvasBoard>
```

Selection is uncontrolled by default; pass `selectedId` +
`onSelectedChange` to control it. Nodes without `x`/`y` flow in the surface
instead of being positioned.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Dotmatrix header caption |
| `meta` | `string` | — | Header meta readout |
| `dotted` | `boolean` | `true` | 20px dot grid on the surface |
| `showReadout` | `boolean` | `true` | Live `SELECTED / …` readout |
| `selectedId` / `defaultSelectedId` | `string \| null` | — | Controlled / initial node |
| `onSelectedChange` | `(id: string) => void` | — | Selection callback |
| `disabled` | `boolean` | `false` | Disables every node |
| `variant` | `"default" \| "quiet" \| "framed"` | `"default"` | Surface chrome |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Minimum height and padding |

`CanvasBoardNode` takes `nodeId` (required), `label`, `description`, and
optional percentage offsets `x` / `y`.

## Accessibility

Nodes are real buttons with `aria-pressed`; the readout is `aria-live="polite"`.
Focus rings are always visible. Hover lift is `motion-safe` only, so reduced
motion users get no transform.

## Do / Don't

- Do keep node labels short — the surface clips overflow at small widths.
- Don't nest interactive controls inside a node; the node itself is the control.
