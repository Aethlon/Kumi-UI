import * as React from "react"

import { JsonEditor } from "@kumi/ui/json-editor"

const STEPS = [
  '{\n  "name": "run,\n  "retries": 3,\n}',
  '{"name":"run","retries":3}',
  '{\n  "name": "run",\n  "retries": 3\n}',
]
const LABELS = ["invalid", "valid compact", "valid formatted"]

export default function JsonEditorDemo() {
  const [step, setStep] = React.useState(0)
  const [text, setText] = React.useState(STEPS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setText(STEPS[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <JsonEditor
        label="Run config"
        value={text}
        onValueChange={(next) => {
          setHanded(true)
          setText(next)
        }}
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={
            "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none " +
            (step === 0 ? "bg-rx-rose" : "bg-rx-emerald")
          }
        />
        {LABELS[step]}
      </p>
    </div>
  )
}
