# Panel

Matte surface panel with header (title, description, dotmatrix meta),
header actions, body and a hairline-separated footer. A plain surface —
no overlay behaviour; pair with `FloatingPanel` when anchoring is needed.

## Install

```tsx
import { Panel } from "@kumi/ui/panel"
```

## Usage

```tsx
<Panel
  title="Relay RELAY-0420"
  meta="REL-0420 / live"
  actions={<Button size="sm" variant="outline">Pause</Button>}
  footer={<p>Uptime / 99.2%</p>}
>
  <p>Throughput is steady.</p>
</Panel>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | ReactNode | — | Header heading |
| `description` | ReactNode | — | Header supporting copy |
| `meta` | string | — | Dotmatrix telemetry line |
| `actions` | ReactNode | — | Header actions (top-right) |
| `footer` | ReactNode | — | Footer slot |
| `tone` | `default \| muted \| outline` | `default` | Surface tone |
| `padding` | `sm \| default \| lg` | `default` | Inner padding |
| `className` and HTML attributes | — | — | Spread onto the `<section>` |

## Accessibility

A plain `<section>` landmark-free surface; interactive content inside keeps
its own semantics and focus rings. Don't nest panels inside panels.

## Do / don't

- Do use to group a metric, its meta and its actions.
- Don't use as a page background — `bg-background` owns the canvas.
