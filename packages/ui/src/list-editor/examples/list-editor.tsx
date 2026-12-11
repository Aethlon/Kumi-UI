import * as React from "react"

import { ListEditor } from "@kumi/ui/list-editor"

const STEPS: string[][] = [
  ["Design review", "Wire telemetry"],
  ["Design review", "Wire telemetry", "Ship"],
  ["Wire telemetry", "Ship", "Design review"],
]

export default function ListEditorDemo() {
  const [, setStep] = React.useState(0)
  const [items, setItems] = React.useState<string[]>(STEPS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setItems(STEPS[next])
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
      <ListEditor
        label="Runbook steps"
        value={items}
        onValueChange={(next) => {
          setHanded(true)
          setItems(next)
        }}
        addLabel="Add step"
        itemPlaceholder="Step description"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {items.filter(Boolean).join(" / ") || "empty"}
      </p>
    </div>
  )
}
