# Props Inspector

Flat props table for one component: name, dotmatrix type, current value, and required/optional markers.

## When to use

- Use it under a selected node in a component tree to show its props.
- Use the per-row copy button to grab a single value.
- Do not use it for Do not use it for nested store state (use `state-inspector`)..

## Install

```tsx
import { PropsInspector } from "@kumi/ui/props-inspector"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| rows | PropsInspectorRow[] | — | `{id,name,type,value,required?,description?}` per prop |
| selectedId | string | — | Controlled selected row; updates when the prop changes |
| onRowSelect | (row)=>void | — | Fired when a row is clicked or activated |
| onCopyValue | (row)=>void | — | Fired after copying a row value |
| emptyLabel | string | No props to inspect. | Empty copy |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |


## Accessibility

- Interactive rows and triggers are real buttons/inputs with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Keyboard: Tab reaches the filter, each row, and each 44px copy button; Enter/Space on a focused row selects it.
- Motion is limited to short eased color/transform tweens (150ms, `--ease-snappy`) and collapses under `prefers-reduced-motion`.
- Content scrolls inside the panel, so it stays usable at 390px.

## Do / Don't

- Use it under a selected node in a component tree to show its props.
- Use the per-row copy button to grab a single value.
- Do not use it for nested store state (use `state-inspector`).
