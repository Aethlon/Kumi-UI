# Quick bar

Full-width chat dock bar in one hairline row: optional **attach**, field, optional **mic toggle**, and **send**. The most complete of the three compact one-line variants:

| Variant | Purpose | Chrome |
| --- | --- | --- |
| `quick-editor` | Edit-in-place a short value | Bordered row, label slot, Save + Cancel |
| `quick-input` | Bare quick reply / prompt | Borderless, inset send arrow only |
| `quick-bar` (this) | Bottom dock of a chat thread | Full-width bar, attach + mic + send |

## Installation

```bash
npx shadcn@latest add @kumi/quick-bar
```

## Usage

```tsx
import { QuickBar } from "@kumi/ui/quick-bar"

export function Demo() {
  return (
    <QuickBar
      onSend={(text) => send(text)}
      onAttach={() => pickFile()}
      onMicToggle={(recording) => setRecording(recording)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Controlled or uncontrolled |
| `onChange` | `(value) => void` | — | Every keystroke (also `""` after send) |
| `onSend` | `(value) => void` | — | Trimmed text on Enter/send; clears uncontrolled |
| `onAttach` | `() => void` | — | Omit to hide the attach button |
| `onMicToggle` | `(recording) => void` | — | Omit to hide the mic button |
| `variant` / `size` | `default\|flush\|docked` / `sm\|md` | `default` / `md` | `docked` = square, top-hairline thread footer |

## Accessibility

- Field has a screen-reader label; attach/mic/send are labelled icon buttons (mic uses `aria-pressed`).
- Send disables when empty; `Enter` sends. Targets are 44px on touch and tighten on desktop, and the bar holds at 390px wide.
- While recording, the mic carries a breathing rose dot and a polite "Recording" announcement; the dot is decorative and the word is the signal.
- `variant="docked"` pads for the bottom safe area.

## Do / don't

- Do use `variant="docked"` pinned to the bottom of a conversation pane.
- Don't use inside narrow reply rows — `quick-input` is the litter-free choice there.

## Related

- [`quick-input`](#/docs/quick-input) — bare send field.
- [`voice-waveform-input`](#/docs/voice-waveform-input) — dedicated recording waveform.
