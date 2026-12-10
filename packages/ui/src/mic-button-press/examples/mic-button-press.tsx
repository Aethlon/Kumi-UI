import * as React from "react"

import { MicButtonPress } from "@kumi/ui/mic-button-press"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

/* Living example: a synthetic hold starts and releases the real mic control,
   so the recording state, timer and clip list change on their own. Pauses on
   hover/focus, hands over permanently on first press, static under
   prefers-reduced-motion. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    state: engaged ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

export default function MicButtonPressDemo() {
  const [clips, setClips] = React.useState<number[]>([])
  const [recording, setRecording] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  const demoRef = React.useRef<HTMLDivElement>(null)

  const { autoplay, state, interactionProps } = useLivingLoop(() => {
    const root = demoRef.current?.querySelector('[data-slot="mic-button-press"]')
    const button = root?.querySelector("button")
    if (!root || !button || button.disabled) return
    button.dispatchEvent(
      new Event(root.hasAttribute("data-recording") ? "pointerup" : "pointerdown", { bubbles: true }),
    )
  })

  // Leaving autoplay mid-hold releases the mic instead of recording forever.
  React.useEffect(() => {
    if (autoplay) return
    const root = demoRef.current?.querySelector('[data-slot="mic-button-press"]')
    if (root?.hasAttribute("data-recording")) {
      root.querySelector("button")?.dispatchEvent(new Event("pointerup", { bubbles: true }))
    }
  }, [autoplay])

  return (
    <div
      ref={demoRef}
      data-autoplay={state}
      className="grid w-full max-w-lg gap-3"
      {...interactionProps}
    >
      <div className="flex flex-wrap items-center gap-3">
        <MicButtonPress
          disabled={disabled}
          onRecordingChange={setRecording}
          onPressEnd={(duration) => setClips((current) => [...current, duration])}
        />
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          {recording ? "Recording — keep holding" : "Hold the mic, release to finish"}
          <Badge variant="secondary" className="font-dotmatrix tabular-nums">
            {clips.length} {clips.length === 1 ? "clip" : "clips"}
          </Badge>
        </span>
      </div>
      {clips.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Recorded clips">
          {clips.map((seconds, index) => (
            <li
              key={`${seconds}-${index}`}
              className="s02-pop-in rounded-md border border-border/35 bg-card px-2 py-1 font-dotmatrix text-xs text-muted-foreground tabular-nums"
            >
              clip {index + 1} · 00:{String(seconds).padStart(2, "0")}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)} className="max-sm:min-h-11">
          {disabled ? "Enable mic" : "Disable mic"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setClips([])} className="max-sm:min-h-11">
          Clear clips
        </Button>
      </div>
    </div>
  )
}
