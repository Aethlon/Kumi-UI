import type * as React from "react"

/** A selected region of the clip, in seconds from the clip start. */
export interface WaveformEditorSelection {
  /** In point, seconds from the start of the clip. */
  start: number
  /** Out point, seconds from the start of the clip. Always after `start`. */
  end: number
}

/** Edit actions the editor can apply and report through `onAction`. */
export type WaveformEditorAction =
  | "trim"
  | "crop"
  | "delete-silence"
  | "delete-selection"
  | "clear-selection"

export interface WaveformEditorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Amplitude per bar, 0–1. Bars below `silenceThreshold` count as silence. */
  data?: readonly number[]
  /** Clip length in seconds, spread evenly across `data`. Defaults to 12. */
  duration?: number
  /** Heading shown above the waveform. */
  title?: string
  /** Helper line under the title. */
  hint?: string
  /** Amplitude below which a bar counts as silence. Defaults to 0.12. */
  silenceThreshold?: number
  /** Controlled selection in seconds. Omit for uncontrolled state. */
  selection?: WaveformEditorSelection | null
  /** Initial selection in seconds for uncontrolled use. */
  defaultSelection?: WaveformEditorSelection | null
  /** Fired whenever the selection changes (drag, nudge, or an edit action). */
  onSelectionChange?: (selection: WaveformEditorSelection | null) => void
  /** Controlled zoom toggle. Omit for uncontrolled state. */
  zoomed?: boolean
  /** Initial zoom toggle state for uncontrolled use. */
  defaultZoomed?: boolean
  /** Fired when the zoom switch changes. */
  onZoomChange?: (zoomed: boolean) => void
  /** Initial zoom level (1–3) used while zoomed. Defaults to 1.75. */
  defaultZoomLevel?: number
  /** Seconds moved per nudge-button press. Defaults to two bars. */
  nudgeStep?: number
  /** Fired after an edit action, with the selection and bars it produced. */
  onAction?: (
    action: WaveformEditorAction,
    selection: WaveformEditorSelection | null,
    bars: number[],
  ) => void
  /** Fired after Trim removes silent bars from both ends. */
  onTrim?: (selection: WaveformEditorSelection | null, bars: number[]) => void
  /** Fired after Crop keeps only the selected region. */
  onCrop?: (selection: WaveformEditorSelection | null, bars: number[]) => void
  /** Fired after Delete silence removes quiet bars throughout. */
  onDeleteSilence?: (selection: WaveformEditorSelection | null, bars: number[]) => void
  disabled?: boolean
}
