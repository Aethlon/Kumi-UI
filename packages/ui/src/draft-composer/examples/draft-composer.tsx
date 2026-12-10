import * as React from "react"

import { DraftComposer, type DraftComposerPayload, type DraftSaveState } from "@kumi/ui/draft-composer"

const PRESETS: { title: string; body: string }[] = [
  { title: "Launch notes", body: "Ships Friday at noon, queue permitting." },
  { title: "Handoff", body: "Reviewed the thread; deploy brief is attached." },
  { title: "", body: "" },
]

export default function DraftComposerExample() {
  const [log, setLog] = React.useState<string[]>([])
  const [step, setStep] = React.useState(0)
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
      stepRef.current = (stepRef.current + 1) % PRESETS.length
      setStep(stepRef.current)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  const preset = PRESETS[step]

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <DraftComposer
        key={step}
        defaultTitle={preset.title}
        defaultBody={preset.body}
        onSaveStateChange={(s: DraftSaveState) => setLog((c) => [...c.slice(-3), `state: ${s}`])}
        onSave={(p: DraftComposerPayload) => setLog((c) => [...c.slice(-3), `saved: ${p.title || "(untitled)"}`])}
        onDiscard={() => setLog((c) => [...c.slice(-3), "discarded"])}
      />
      {log.length ? (
        <ul className="flex flex-col gap-1" aria-label="Draft activity">
          {log.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
