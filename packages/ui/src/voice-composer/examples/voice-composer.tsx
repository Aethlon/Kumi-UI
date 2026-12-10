import * as React from "react"

import { VoiceComposer } from "@kumi/ui/voice-composer"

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

/* Living example: recording toggles every 2.6s so the waveform, timer and
   mic state tween along; it pauses on hover/focus and hands over for good on
   the first pointer/key press or mic toggle. Reduced motion pins idle. */
export default function VoiceComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [log, setLog] = React.useState<string[]>([])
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
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
    >
      <VoiceComposer
        recording={autoRecording}
        onRecordingChange={(recording, seconds) => {
          setHandedOver(true)
          setLog((current) => [
            ...current.slice(-2),
            recording ? "recording started" : `recording stopped at ${seconds}s`,
          ])
        }}
        onSubmit={(text) => setSent((current) => [...current, text])}
      />
      <ul className="flex flex-col gap-1" aria-label="Voice activity">
        {[...log, ...sent.map((text) => `sent: ${text}`)].map((line, index) => (
          <li key={index} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
            {line}
          </li>
        ))}
      </ul>
    </div>
  )
}
