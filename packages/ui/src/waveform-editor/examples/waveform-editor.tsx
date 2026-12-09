import * as React from "react"

import { useDemoValues } from "@kumi/ui/playground"
import { WaveformEditor, type WaveformEditorAction } from "@kumi/ui/waveform-editor"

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

export function WaveformEditorExample() {
  const v = useDemoValues<{ variant: "default" | "plain"; disabled: boolean }>(
    "waveform-editor",
  )
  const [lastAction, setLastAction] = React.useState<WaveformEditorAction | null>(null)
  const [barsLeft, setBarsLeft] = React.useState<number | null>(null)

  return (
    <div className="grid w-full min-w-0 gap-4">
      <WaveformEditor
        variant={v.variant}
        disabled={v.disabled}
        data={CLIP_DATA}
        duration={14}
        title="Take 01 — voice memo"
        defaultSelection={{ start: 3.5, end: 8.5 }}
        nudgeStep={0.25}
        onAction={(action, _selection, bars) => {
          setLastAction(action)
          setBarsLeft(bars.length)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {lastAction && barsLeft !== null
          ? `LAST ACTION — ${lastAction.replaceAll("-", " ").toUpperCase()} · ${barsLeft} BARS LEFT`
          : "READY — DRAG THE WAVEFORM OR USE THE NUDGE BUTTONS"}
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
