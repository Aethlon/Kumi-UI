# Run Export

A format menu for exporting one run. Choosing CSV or JSON previews the exact payload and, by default, copies it.

## When to use

- Use it when operators need to paste a run into a ticket, sheet or notebook.
- Do not use it for file downloads — wire `onExport` to your download endpoint if you need a file.

## Install

```tsx
import { RunExport } from "@kumi/ui/run-export"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| runId | string | RUN-0420 | Used when generating default payloads |
| formats | ("csv" \| "json")[] | ["csv", "json"] | Menu entries to offer |
| payloads | Partial\<Record\<format, string>> | generated | Explicit CSV/JSON payloads |
| initialCopyOnExport | boolean | true | Whether choosing a format copies to the clipboard |
| onExport / onCopy | (format, payload) => void | — | Fires on menu choice / after a copy |

## Accessibility

- The menu is a Base UI dropdown: arrows move, `Escape` closes, items use `data-highlighted` styling.
- The "Copy payload on export" checkbox is a real `Checkbox` with a visible label; preview-only mode is announced as text.
- The payload preview is plain text in a scrollable region.

## Do / Don't

- Do pass explicit `payloads` from real run data — generated defaults are a demo scaffold.
- Don't copy silently when the checkbox is off; preview-only is a deliberate, visible mode.

## Motion

- The format badge and preview swap with a short reveal when the format changes; copied feedback pops with its state word.
- The format menu follows the overlay contract (staged menu enter/exit) and stays inside `max-w-[calc(100vw-2rem)]` at 390px.
- Trigger and menu rows keep 44px touch targets on phones; reduced motion collapses menu and reveal motion.
