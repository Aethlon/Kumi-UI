# Agent Panel Header

The header chrome for an agent panel: leading sigil or icon, title with count and status pill, subtitle and dotmatrix meta, plus trailing badges and actions.

## When to use

- Use it at the top of an agent detail panel, drawer or inspector surface.
- Pass `agentName` for the sigil, or `icon` for a generic panel glyph — not both (the sigil wins).
- Set `sticky` when the panel body scrolls under the header.

## Install

```tsx
import { AgentPanelHeader } from "@kumi/ui/agent-panel-header"
```

## Usage

```tsx
<AgentPanelHeader
  title="Atlas"
  agentName="Atlas"
  subtitle="Indexer — workspace sources"
  meta="RUN #A013F · 00:04:12"
  count={14}
  status="running"
  actions={<Button size="sm" variant="secondary">Refresh</Button>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | required | Panel title (`h3`, truncated) |
| `subtitle` | `ReactNode` | — | Muted line under the title |
| `agentName` | `string` | — | Seeds the leading sigil |
| `tone` | `AgentTone` | `"auto"` | Sigil accent |
| `icon` | `ReactNode` | — | Leading glyph when no `agentName` |
| `status` | `AgentPanelHeaderStatus` | — | Run-status pill beside the title |
| `meta` | `string` | — | Dotmatrix telemetry line |
| `count` | `number` | — | Count beside the title (dotmatrix) |
| `badges` | `ReactNode` | — | Trailing secondary content |
| `actions` | `ReactNode` | — | Trailing primary controls |
| `sticky` | `boolean` | `false` | Sticks to the scroll container top with a matte well |
| `variant` | `"default" \| "plain"` | `"default"` | Hairline divider or none |
| `size` | `"sm" \| "md"` | `"md"` | Header padding / sigil size |
| `children` | `ReactNode` | — | Extra lines under the subtitle |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-panel-header` (with `data-status`, `data-sticky`), `agent-panel-header-count`, `agent-panel-header-status`, inner `agent-mark`, `agent-status-pill`.

## Motion

- A changed `count` or `status` re-keys its node and plays a short `s02-pop-in`; both carry `motion-reduce:animate-none` so reduced motion renders the final value instantly.
- `sticky` headers get top safe-area padding (`env(safe-area-inset-top)`) and a hairline rim instead of a blur.

## Accessibility

- The title is a real heading; status is text in a pill, never colour alone.
- Actions are your own buttons — they carry the shared focus rings.

## Do / don't

- Do keep actions to one or two controls; overflow belongs in a menu.
- Don't nest another heading hierarchy inside `children`.
