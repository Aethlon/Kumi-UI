import * as React from "react"

import { ComposerActions } from "@kumi/ui/composer-actions"
import { ComposerField } from "@kumi/ui/composer-field"

const PHRASES = ["Voice note for the handoff thread", "Attach the deploy brief", "Type, then send when ready"]

export default function ComposerActionsDemo() {
  const [value, setValue] = React.useState(PHRASES[0])
  const [log, setLog] = React.useState<string[]>([])
  const [recording, setRecording] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current += 1
      setValue(PHRASES[stepRef.current % PHRASES.length])
      setRecording(stepRef.current % 2 === 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  function submit() {
    const text = value.trim()
    if (!text) return
    setHanded(true)
    setLog((current) => [...current.slice(-2), "sent: " + text])
    setValue("")
  }

  return (
    <div
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <ComposerField
          value={value}
          onValueChange={(next) => {
            setHanded(true)
            setValue(next)
          }}
          onSubmit={() => submit()}
          label="Draft message"
          placeholder="Type to enable send…"
        />
        <ComposerActions
          canSend={value.trim().length > 0}
          onAttach={() => setLog((current) => [...current.slice(-2), "attach tapped"])}
          onMic={() => {}}
          micPressed={recording}
          onMicPressChange={(next) => {
            setHanded(true)
            setRecording(next)
          }}
          onSubmit={submit}
          className="px-1 pt-1"
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {recording ? "mic on · " : "mic off · "}
        {log.length === 0 ? "no actions yet" : log[log.length - 1]}
      </p>
    </div>
  )
}
