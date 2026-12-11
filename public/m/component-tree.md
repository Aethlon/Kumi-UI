# Component Tree

React component hierarchy — names, source files, props counts, and render counts per node.

## When to use

- Use it to inspect the rendered component tree (React DevTools style).
- Pair selection with `props-inspector` to show the selected component's props.
- Do not use it for Do not use it for DOM markup (use `dom-tree`) or store state (use `state-inspector`)..

## Install

```tsx
import { ComponentTree } from "@kumi/ui/component-tree"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| nodes | ComponentTreeNode[] | — | `{id,name,filePath?,propsCount?,renderCount?,children?}` |
| showRenderCount | boolean | true | Show the `×N` render-count meta |
| onSelectNode | (node)=>void | — | Fired on row click |
| defaultExpandedIds | string[] | top-level parents | Initially expanded ids |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |

This is the **component** data model: PascalCase names, files, and render counts. `tree-inspector` is the generic version, `dom-tree` shows markup, and `state-inspector` shows values.

## Accessibility

- Rows are buttons in a `role="tree"`; selection is exposed with `aria-selected` and expansion with `aria-expanded`.
- Keyboard: ArrowDown/ArrowUp move between visible rows, ArrowRight expands or moves to the first child, ArrowLeft collapses or moves to the parent.
- The tree scrolls internally (`max-h-72` + overflow) so it stays usable at 390px; labels truncate instead of widening the panel.
- Motion is a 150ms eased color/chevron tween and collapses under `prefers-reduced-motion`.

## Do / Don't

- Use it to inspect the rendered component tree (React DevTools style).
- Pair selection with `props-inspector` to show the selected component's props.
- Do not use it for DOM markup (use `dom-tree`) or store state (use `state-inspector`).

## Motion & interaction

Rows are at least 44px tall with press feedback; the caret rotates on expand and newly revealed rows cascade in. Rows expose data-open alongside aria-expanded. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
