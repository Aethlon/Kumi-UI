# Split View

Two panes divided by a draggable, keyboard-operable separator with a clamped percentage ratio.

## Installation

```tsx
import { SplitView } from "@kumi/ui/split-view"
```

## Usage

```tsx
<SplitView
  ratio={ratio}
  onRatioChange={setRatio}
  first={<ConversationList />}
  second={<ConversationDetail />}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `first` / `second` | ReactNode | - | Pane slots |
| `ratio` / `defaultRatio` | number | `50` | First-pane percentage, controlled or uncontrolled |
| `onRatioChange` | `(ratio) => void` | - | Called with the clamped integer percentage |
| `min` / `max` | number | `10` / `90` | Clamp bounds |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Side-by-side (stacks below sm) or stacked |
| `variant` | `"default" \| "muted"` | `"default"` | Container/divider treatment |
| `disabled` | boolean | `false` | Removes separator from tab order, ignores input |
| `separatorLabel` | string | `"Resize panes"` | Separator accessible name |

## A11y

- Separator follows the window-splitter pattern: `role="separator"`, `aria-valuenow/min/max` and `aria-valuetext`, focusable with a visible ring.
- Arrows resize by 1 (Shift: 10), PageUp/PageDown by 10, Home/End jump to bounds.
- Pointer drag uses capture and `touch-none`; below 640px the horizontal layout stacks and drags on Y. On coarse pointers the divider expands its hit area to 44px.

## Motion

- Programmatic and keyboard ratio changes tween the pane basis (`--duration-layout`, `--ease-smooth`); while dragging the transition is removed so the divider tracks the pointer 1:1.
- The grip thickens on hover and the divider takes an accent fill while pressed or dragged.
- The example autoplays a ratio preset cycle (~2.6s), pauses on hover or focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do persist `ratio` per workspace when the arrangement matters.
- Don't nest Split Views deeper than two levels; use Dashboard Layout for shells.
