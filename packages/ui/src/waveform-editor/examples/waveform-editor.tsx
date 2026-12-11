import * as React from "react"

import { useDemoValues } from "@kumi/ui/playground"
import {
  WaveformEditor,
  type WaveformEditorAction,
  type WaveformEditorSelection,
} from "@kumi/ui/waveform-editor"

/* Stable module-level clip so the editor's working copy is not reset on
   every parent render. Quiet head and tail give Trim something to remove;
   the dip in the middle gives Delete silence a target. */
const CLIP_DATA: number[] = Array.from({ length: 56 }, (_, index) => {
  if (index < 4 || index > 51) return 0.04 + (index % 3) * 0.02
  if (index >= 26 && index <= 29) return 0.07
  const wave = 0.5 + 0.42 * Math.abs(Math.sin(index * 0.62))
  return Math.min(0.96, wave)
})

const QUIET_DATA = [0.05, 0.08, 0.3, 0.55, 0.4, 0.06]

const SELECTIONS: WaveformEditorSelection[] = [
  { start: 3.5, end: 8.5 },
  { start: 8.5, end: 11.5 },
  { start: 1, end: 4.5 },
  { start: 5, end: 10 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function WaveformEditorExample() {
  const v = useDemoValues<{ variant: "default" | "plain"; disabled: boolean }>(
    "waveform-editor",
  )
  const [lastAction, setLastAction] = React.useState<WaveformEditorAction | null>(null)
  const [barsLeft, setBarsLeft] = React.useState<number | null>(null)
  const [selection, setSelection] = React.useState<WaveformEditorSelection | null>(
    SELECTIONS[0],
  )
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    if (v.disabled) return
    stageRef.current = (stageRef.current + 1) % SELECTIONS.length
    setSelection(SELECTIONS[stageRef.current] ?? null)
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-4">
      <WaveformEditor
        variant={v.variant}
        disabled={v.disabled}
        data={CLIP_DATA}
        duration={14}
        title="Take 01 — voice memo"
        selection={selection}
        onSelectionChange={setSelection}
        nudgeStep={0.25}
        onAction={(action, _selection, bars) => {
          setLastAction(action)
          setBarsLeft(bars.length)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        <span
          key={lastAction && barsLeft !== null ? `${lastAction}-${barsLeft}` : "ready"}
          className="s02-overlay-in"
        >
          {lastAction && barsLeft !== null
            ? `LAST ACTION — ${lastAction.replaceAll("-", " ").toUpperCase()} · ${barsLeft} BARS LEFT`
            : "READY — DRAG THE WAVEFORM OR USE THE NUDGE BUTTONS"}
        </span>
      </p>
      <WaveformEditor
        data={QUIET_DATA}
        duration={3}
        title="Take 02 — disabled"
        hint="Editing is disabled for this clip."
        disabled
      />
    </div>
  )
}

export default WaveformEditorExample
