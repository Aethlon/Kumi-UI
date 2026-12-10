# DOM Tree

Rendered markup hierarchy — tag names, attributes, and text previews, with a detail strip for the selected element.

## When to use

- Use it to inspect the live DOM (Elements-panel style).
- Selecting a node lists all of its attributes below the tree.
- Do not use it for Do not use it for React components (use `component-tree`) — DOM nodes answer “what markup rendered?”, not “which component?”.

## Install

```tsx
import { DomTree } from "@kumi/ui/dom-tree"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| nodes | DomTreeNode[] | — | `{id,tag,attributes?,text?,children?}` |
| onSelectNode | (node)=>void | — | Fired on row click; also fills the detail strip |
| defaultExpandedIds | string[] | top-level parents | Initially expanded ids |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |

This is the **DOM** data model: lowercase tags and attributes. `component-tree` shows PascalCase components with render counts, `state-inspector` shows values, and `tree-inspector` is the generic shell.

## Accessibility

- Rows are buttons in a `role="tree"`; selection is exposed with `aria-selected` and expansion with `aria-expanded`.
- Keyboard: ArrowDown/ArrowUp move between visible rows, ArrowRight expands or moves to the first child, ArrowLeft collapses or moves to the parent.
- The tree scrolls internally (`max-h-72` + overflow) so it stays usable at 390px; labels truncate instead of widening the panel.
- Motion is a 150ms eased color/chevron tween and collapses under `prefers-reduced-motion`.

## Do / Don't

- Use it to inspect the live DOM (Elements-panel style).
- Selecting a node lists all of its attributes below the tree.
- Do not use it for React components (use `component-tree`) — DOM nodes answer “what markup rendered?”, not “which component?”
