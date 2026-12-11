# Inspector Panel Dev

Developer right-rail inspector with collapsible sections that accept rows or arbitrary node content.

## When to use

- Use it as the right rail of a devtools surface (props, state, network, perf).
- Use section `content` for chips, mini trees, or charts.
- Do not use it for Do not use it for end-user settings forms..

## Install

```tsx
import { InspectorPanelDev } from "@kumi/ui/inspector-panel-dev"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| sections | InspectorPanelDevSection[] | — | Sections with `rows` or `content`, optional dotmatrix `meta` |
| selectedSectionId | string | — | Highlights the active section |
| onSelectSection | (id)=>void | — | Fired when a section header is clicked |
| onClose / footerNote | fn / string | — | Optional close button and dotmatrix footer |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |


## Accessibility

- Interactive rows and triggers are real buttons/inputs with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Keyboard: Tab reaches controls; trees also support ArrowUp/ArrowDown to move between rows and ArrowRight/ArrowLeft to expand or collapse.
- Motion is limited to short eased color/transform tweens (150ms, `--ease-snappy`) and collapses under `prefers-reduced-motion`.
- Content scrolls inside the panel, so it stays usable at 390px.

## Motion

- Sections expand and collapse with a grid-template-rows 0fr -> 1fr tween plus opacity (content stays mounted, hidden from tab order when closed); headers are 44px targets with hover/focus/active tints. The example cycles the selected section every 2.6s until touched.


## Do / Don't

- Use it as the right rail of a devtools surface (props, state, network, perf).
- Use section `content` for chips, mini trees, or charts.
- Do not use it for end-user settings forms.
