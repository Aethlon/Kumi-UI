# Image editor bar

A toolbar row for image editing: toggle tools stay pressed, momentary actions fire once, and Reset / Apply close the bar.

## When to use

- A canvas or preview needs an editing toolstrip without owning the adjustment maths.
- Tools mix modes (crop, brightness panels) with one-shot transforms (rotate, flip).

## When not to use

- Adjustments with live values — use `image-tools`, which owns the sliders and the filter.
- A general app command bar — use `toolbar`.

## Usage

```tsx
import { ImageEditorBar } from "@kumi/ui/image-editor-bar"

<ImageEditorBar
  onToolAction={(id) => console.log(id)}
  onApply={() => save()}
  onReset={() => reset()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tools` | `ImageEditorTool[]` | built-in set | Tools (`id`, `label`, optional `toggle`, `disabled`, `shortcut`). |
| `activeTool` / `defaultActiveTool` | `string \| null` | `null` | Controlled / uncontrolled pressed toggle tool. |
| `onActiveToolChange` | `(toolId, tool) => void` | — | Fires only for toggle tools. |
| `onToolAction` | `(toolId) => void` | — | Fires for every press, including rotate / flip. |
| `onReset` / `onApply` | `() => void` | — | End actions; `applyLabel` renames Apply. |
| `showApply` / `showReset` | `boolean` | `true` | End-action visibility. |
| `density` | `"default" \| "compact"` | `"default"` | Bar padding. |

## Motion & examples

- Every tool and end action is a 44px target with press polish; toggle state changes tween the button tone and never rely on colour alone (`aria-pressed` + printed label).
- The example cycles the active toggle tool every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Accessibility

- `role="toolbar"` with arrow-key movement between tools; every tool is also a normal `Tab` stop.
- Toggle tools expose `aria-pressed`; icon-only widths still carry the full `aria-label`, and tooltips name the tool on hover/focus.
- Text labels appear from the medium breakpoint up, so the bar stays usable at 390px without overflow.
