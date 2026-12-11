import * as React from "react"

import { KeyValueEditor, type KeyValueEntry } from "@kumi/ui/key-value-editor"

const STEPS: KeyValueEntry[][] = [
  [
    { id: "env-1", key: "APP_ENV", value: "staging" },
    { id: "env-2", key: "LOG_LEVEL", value: "info" },
  ],
  [
    { id: "env-1", key: "APP_ENV", value: "staging" },
    { id: "env-2", key: "LOG_LEVEL", value: "info" },
    { id: "env-3", key: "REGION", value: "eu-west" },
  ],
  [
    { id: "env-1", key: "APP_ENV", value: "production" },
    { id: "env-2", key: "LOG_LEVEL", value: "warn" },
    { id: "env-3", key: "REGION", value: "eu-west" },
  ],
]

export default function KeyValueEditorDemo() {
  const [, setStep] = React.useState(0)
  const [entries, setEntries] = React.useState<KeyValueEntry[]>(STEPS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setEntries(STEPS[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  const filled = entries.filter((entry) => entry.key.trim() !== "").length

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
      <KeyValueEditor
        label="Environment"
        value={entries}
        onValueChange={(next) => {
          setHanded(true)
          setEntries(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {filled} filled · {entries.length} rows
      </p>
    </div>
  )
}
