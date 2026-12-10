import * as React from "react"

import { EditLastMessage } from "@kumi/ui/edit-last-message"

const PRESETS = [
  { text: "Deploy at noon unless the queue is still red.", edited: false },
  { text: "Deploy at noon — queue is green.", edited: true },
  { text: "Deploy at noon, confirmed with on-call.", edited: true },
]

export function EditLastMessageExample() {
  const [step, setStep] = React.useState(0)
  const [saved, setSaved] = React.useState<string | null>(null)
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
      setSaved(null)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  const preset = PRESETS[step]
  const current = saved ?? preset.text

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <EditLastMessage
        key={step}
        message={current}
        edited={preset.edited}
        onSave={(text) => {
          setHanded(true)
          setSaved(text)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        current="{current}"
      </p>
    </div>
  )
}

export default EditLastMessageExample
