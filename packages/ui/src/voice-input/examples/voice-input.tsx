import * as React from "react"

import { PromptComposer } from "@kumi/ui/prompt-composer"
import { VoiceInput } from "@kumi/ui/voice-input"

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

/* Living example: recording toggles every 2.6s so the waveform pill reveals
   and collapses; it pauses on hover/focus and hands over for good on the
   first pointer/key press or mic toggle. Reduced motion pins idle. */
export default function VoiceInputDemo() {
  const [text, setText] = React.useState("")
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
      className="w-full max-w-lg"
    >
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Dictate a prompt, or type…"
        leftActions={
          <VoiceInput
            recording={autoRecording}
            onToggle={() => setHandedOver(true)}
            onTranscript={setText}
          />
        }
      />
      <p className="mt-2 px-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
        {text ? `TRANSCRIPT ${text.length} CHARS` : "NO TRANSCRIPT YET"}
      </p>
    </div>
  )
}
