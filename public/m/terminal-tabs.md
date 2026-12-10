# Terminal tabs

Session tabs for a multi-shell terminal window — switch, close and add shells without leaving the keyboard. The shipped `Terminal` shows a single fixed tab label; TerminalTabs is the working strip around your own panes.

## When to use

- Use it above stacked `TerminalPane` bodies when each tab owns its own scrollback.
- Do not use it for page navigation — that is `Tabs` / `TabBar`.

## Install

```tsx
import { TerminalTabs } from "@kumi/ui/terminal-tabs"
```

## Usage

```tsx
<TerminalTabs
  tabs={[{ id: "dev", label: "dev", status: "running" }]}
  activeId={activeId}
  onTabChange={setActiveId}
  onClose={removeTab}
  onAdd={addTab}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TerminalTabItem[]` | — | Sessions with `label`, optional `meta` and `status` dot |
| `activeId` / `defaultActiveId` | `string` | first tab | Controlled or uncontrolled selection |
| `onTabChange` | `(id) => void` | — | Fired on click and on arrow-key moves |
| `onClose` | `(id) => void` | — | Renders per-tab close buttons when set |
| `onAdd` | `() => void` | — | Renders the add button when set |
| `closable` (per tab) | `boolean` | `true` | Pin a tab without a close button |
| `variant` | `"default" \| "flush"` | `"default"` | Standalone strip or flush under a header |

Slots: `terminal-tabs`, `terminal-tabs-close`.

## Accessibility

- `role="tablist"` / `role="tab"` with roving tabindex: ArrowLeft/ArrowRight move selection and focus, wrapping at both ends.
- The strip scrolls horizontally inside its own box, so a 390px viewport never gains a page-level overflow.
- Close buttons are labelled with the session name (`Close dev`).

## Do / don't

- Do keep `meta` to a port or shell name — it is dotmatrix telemetry, not a second title.
- Don't put the page's primary navigation in a terminal tab strip.
