# Waveform Editor

A waveform region editor: amplitude bars you can drag to select, with in/out time readouts, keyboard nudge buttons, a zoom toggle with level slider, and trim, crop, delete-silence and delete-selection actions.

## When to use

- Use it when a user needs to pick a region of an audio clip — a trim range, a highlight, a section to keep or remove.
- Do not use it for playback. It edits a selection and the bar data; pair it with your own player if you need audio.

## Install

```tsx
import { WaveformEditor } from "@kumi/ui/waveform-editor"
```

Composes Button, Badge, Slider and Switch, so those registry items must be installed alongside it.

## Usage

```tsx
<WaveformEditor
  data={[0.1, 0.4, 0.8, 0.5, 0.9, 0.3]}
  duration={12}
  defaultSelection={{ start: 2, end: 5 }}
  onAction={(action, selection, bars) => {
    // action: "trim" | "crop" | "delete-silence" | "delete-selection" | "clear-selection"
  }}
/>
```

`data` is amplitude per bar (0–1); `duration` (seconds) is spread evenly across the bars. The editor keeps a working copy of the bars: Crop, Delete selection, Delete silence and Trim ends slice that copy and report the result through `onAction`. Passing a new `data` array resets the clip.

Selection is uncontrolled by default (`defaultSelection`, `onSelectionChange`) and can be controlled with the `selection` prop. Zoom is likewise uncontrolled unless you pass `zoomed` / `onZoomChange`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[]` | fallback clip | Amplitude per bar, 0–1 |
| `duration` | `number` | `12` | Clip length in seconds |
| `title` | `string` | `"Waveform editor"` | Heading above the waveform |
| `hint` | `string` | drag instructions | Helper line under the title |
| `silenceThreshold` | `number` | `0.12` | Bars below this count as silence |
| `selection` | `{ start, end } \| null` | — | Controlled selection, seconds |
| `defaultSelection` | `{ start, end } \| null` | centre region | Initial selection |
| `onSelectionChange` | `(selection) => void` | — | Fired on drag, nudge and edits |
| `zoomed` / `defaultZoomed` | `boolean` | `false` | Zoom toggle state |
| `onZoomChange` | `(zoomed) => void` | — | Fired by the zoom switch |
| `defaultZoomLevel` | `number` | `1.75` | Zoom slider value, 1–3 |
| `nudgeStep` | `number` | two bars | Seconds per nudge press |
| `onAction` | `(action, selection, bars) => void` | — | Fired after an edit action |
| `onTrim` / `onCrop` / `onDeleteSilence` | `(selection, bars) => void` | — | Per-action callbacks |
| `disabled` | `boolean` | `false` | Disables drag, keys and controls |
| `variant` / `size` | cva | `default` / `default` | Panel chrome and waveform height |

## Variants

- `variant`: `default` (card panel with hairline border) or `plain` (borderless).
- `size`: `sm`, `default`, `lg` — panel padding; the waveform track height follows (`h-16` / `h-20` / `h-24`).

## Accessibility

- The waveform surface is a focusable group. Dragging selects with a pointer; the **IN/OUT nudge buttons** are the keyboard fallback and move each edge by `nudgeStep`.
- On the focused surface, `←` / `→` move the whole selection and `Shift + ←` / `→` resize the out point.
- In/out times and the selected duration are announced through an `aria-live="polite"` dotmatrix readout, and every edit action writes a short confirmation line.
- Zoom is a real switch plus a labelled slider; both are disabled while the editor is disabled.
- Transitions collapse under `prefers-reduced-motion`; no looping animation is used.
- At narrow widths the waveform scrolls horizontally inside its own well when zoomed — the page never overflows.

## Do / Don't

- Do pass a stable `data` array (module-level constant or memoised): a new array identity resets the working clip.
- Do handle `onAction` to persist the returned bars and selection.
- Don't use it as a playback progress bar — there is no playhead or audio element.
- Don't rely on the fallback clip in production; always pass real amplitude data.
