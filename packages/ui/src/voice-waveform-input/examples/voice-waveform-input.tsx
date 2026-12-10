import * as React from "react"

import { VoiceWaveformInput } from "@kumi/ui/voice-waveform-input"

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: recording toggles every 2.6s so the bars lift and settle,
   pauses on hover/focus and hands over for good on the first pointer/key
   press or mic toggle. Reduced motion pins idle. */
export function VoiceWaveformInputExample() {
  const [last, setLast] = React.useState("Tap the mic — bars animate while recording.")
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setFrame((current) => current + 1), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  const autoRecording = !reduceMotion && !handedOver ? frame % 2 === 0 : undefined

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <VoiceWaveformInput
        bars={28}
        recording={autoRecording}
        onRecordingChange={() => setHandedOver(true)}
        onStop={(seconds) => setLast(`Stopped after ${seconds}s — transcript would land here.`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {last}
      </p>
    </div>
  )
}

export default VoiceWaveformInputExample
