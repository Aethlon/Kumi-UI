# Network Log

Chronological stream of network entries — one compact row per request with expandable detail.

## When to use

- Use it for a live activity feed where order and recency matter.
- Pause the live indicator, filter by status class, and expand a row for detail.
- Do not use it for Do not use it as a sortable table (use `network-panel`)..

## Install

```tsx
import { NetworkLog } from "@kumi/ui/network-log"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| entries | NetworkLogEntry[] | — | `{id,method,url,status,durationMs,timestamp,sizeBytes?}` in display order |
| onSelectEntry | (entry)=>void | — | Fired when a row is expanded |
| emptyLabel | string | No network activity yet. | Empty copy |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |

Status dots and codes tone by class (2xx emerald, 3xx sky, 4xx amber, 5xx rose) — always with the printed numeric code. The LIVE indicator breathes calmly (`s02-breathe`, parked on phones and under reduced motion) and turns amber with the printed "PAUSED" word while paused.

## Accessibility

- Filters and row actions are real buttons with `aria-pressed`/`aria-label` and visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Tables/lists scroll inside the panel (horizontal on narrow screens) so they stay usable at 390px.
- Row detail reveals with a staged `grid-template-rows: 0fr → 1fr` tween (250ms, `--ease-smooth`) driven by `data-state`, staying mounted but `inert` while closed; the caret rotates instead of swapping. Rows are at least 44px tall on touch screens, with a focus equivalent for every hover state. Motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Use it for a live activity feed where order and recency matter.
- Pause the live indicator, filter by status class, and expand a row for detail.
- Do not use it as a sortable table (use `network-panel`).
