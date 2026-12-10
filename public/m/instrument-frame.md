# Instrument frame

A telemetry frame: header strip with live dot, title, dotmatrix meta, status badge and actions, an optional dotmatrix readout strip, a body, and an optional footer strip.

## When to use

- Use it as the outer frame for one live instrument (run telemetry, throughput, health).
- Use `FramePanel` for panels nested inside it, and `SpecimenFrame` for static indexed specimens.
- Do not animate readouts without a pause control - consumers need to freeze values to read them.

## Install

```tsx
import { InstrumentFrame } from "@kumi/ui/instrument-frame"
```

## Usage

```tsx
<InstrumentFrame
  title="Run telemetry"
  meta="#A013F"
  statusLabel="Live"
  readouts={[
    { label: "CPU", value: "42%", tone: "brand" },
    { label: "Errors", value: "0", tone: "rose" },
  ]}
>
  <p>Instrument body</p>
</InstrumentFrame>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Instrument name in the header strip |
| `meta` | `string` | - | Dotmatrix meta in the header strip |
| `statusLabel` | `string` | - | Outline Badge status; hides the live dot |
| `live` | `boolean` | `true` | Pulsing live dot (hidden when `statusLabel` is set) |
| `readouts` | `InstrumentReadout[]` | - | `{ label, value, tone? }` strip cells |
| `actions` | `ReactNode` | - | Header trailing controls (for example pause) |
| `footer` | `ReactNode` | - | Footer strip content |
| `variant` | `"default" \| "quiet"` | `"default"` | Frame fill/outline |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Body padding |
| `children` | `ReactNode` | - | Instrument body |
| `className` | `string` | - | Merged after component classes |

Slots: `instrument-frame`, `instrument-frame-header`, `instrument-frame-live-dot`, `instrument-frame-title`, `instrument-frame-meta`, `instrument-frame-status`, `instrument-frame-actions`, `instrument-frame-readouts`, `instrument-frame-readout`, `instrument-frame-readout-value`, `instrument-frame-body`, `instrument-frame-footer`.

## Accessibility

- Renders a `<section>`; the live pulse is decorative (`aria-hidden`) and stops under `prefers-reduced-motion`.
- Readouts wrap at 390px (two-up minimum via `min-w-28` cells).

## Do / don't

- Do drive `statusLabel`/`live` from the same state that drives the values.
- Don't put rapidly changing numbers in an `aria-live` region - announce summaries only.
