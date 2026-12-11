# Log export

Copy/download actions for a log payload: Copy writes to the clipboard and morphs to a brief Copied state; Download writes the same text to a named file. Both callbacks fire regardless of browser capability, so a parent can audit, count or mirror the export.

## When to use

- Use it in a log viewer header or footer wherever the visible lines are the payload.
- Use `CopyButton` for a single generic copy action without a download pair.
- Use `ExportMenu` when the user picks among many formats and destinations.

## Install

```tsx
import { LogExport } from "@kumi/ui/log-export"
```

## Usage

```tsx
<LogExport text={lines.join("\n")} filename="worker.log" onCopy={trackCopy} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Payload for both actions; empty disables both |
| `filename` | `string` | `"logs.txt"` | Download file name |
| `contentType` | `string` | `"text/plain;charset=utf-8"` | Blob MIME type |
| `copyLabel` / `copiedLabel` | `string` | `"Copy logs"` / `"Copied"` | Button labels for the two states |
| `downloadLabel` | `string` | `"Download"` | Download button label |
| `onCopy` | `(text) => void` | — | Fired after the clipboard attempt |
| `onDownload` | `(text, filename) => void` | — | Fired before the file write |
| `variant` | `"default" \| "boxed"` | `"default"` | Bare action pair, or a bordered strip |

Slot: `log-export`.

## Accessibility

- Both actions are labelled buttons; the Copied state is text plus a check icon, not colour alone, and resets after 1600ms.
- Buttons stay at least 36px tall on touch viewports and wrap at 390px.

## Motion

- The copy action pops between Copy and Copied (icon plus printed word) with a brief copied state on the root; both actions are 44px targets with native press feedback. The example cycles log payloads every 2.6s until an export is pressed.


## Do / don't

- Do pass the lines the user currently sees (post-filter), not the full raw log.
- Don't rely on the download alone for auditing — listen to `onDownload`.
