# Log stream

A live log surface that follows appended lines. Rows reuse `LogRow`; the shipped `LogViewer` is a static snapshot with its own built-in level filter — LogStream is the streaming chrome around a feed you own: live/paused state, a pause toggle, clear, and auto-scroll that stops while paused.

## When to use

- Use it for tail-following feeds (workers, dev servers, agent runs) where lines arrive over time.
- Use `LogViewerPro` when the user needs to filter and search a settled log.
- Use `LogViewer` for a simple static card with a segmented level filter.

## Install

```tsx
import { LogStream } from "@kumi/ui/log-stream"
```

## Usage

```tsx
<LogStream lines={lines} paused={paused} onPausedChange={setPaused} onClear={clear} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `LogStreamLine[]` | — | `id`, `time`, `level`, `text` per line; parent owns the feed |
| `title` | `string` | `"Live log"` | Header title and log region label |
| `paused` / `defaultPaused` | `boolean` | `false` | Controlled or uncontrolled pause |
| `onPausedChange` | `(paused) => void` | — | Fired by the Pause/Resume button |
| `onClear` | `() => void` | — | Renders the clear button when set |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered card, or flush inside a panel |

Slots: `log-stream`, `log-stream-body`.

## Accessibility

- The feed is a `role="log"` region; while paused the live region turns off (`aria-live="off"`) so screen readers are not spammed by a frozen view.
- Pause is a toggle button (`aria-pressed`) with a text label; the body scrolls internally at 390px (with `overscroll-contain`, so it never chains to the page). The live/paused dot is always paired with the printed "Live"/"Paused" word, and clear is a 44px touch target.

## Motion

- The live dot breathes calmly (`s02-breathe`, parked on phones and under reduced motion); the paused dot is static amber. Status changes tween colour only.

## Do / don't

- Do stop or buffer your timer while paused if the view must freeze exactly — the component stops following, your feed decides buffering.
- Don't mount an unbounded feed; trim old lines in your state handler (the example keeps the last 12).
