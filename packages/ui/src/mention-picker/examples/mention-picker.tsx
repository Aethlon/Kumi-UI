import * as React from "react"

import { MentionPicker } from "@kumi/ui/mention-picker"

const PEOPLE = [
  { id: "aria", label: "aria", detail: "Design systems" },
  { id: "kenji", label: "kenji", detail: "Runtime" },
  { id: "mara", label: "mara", detail: "Data" },
  { id: "agent-7", label: "agent-7", detail: "Telemetry agent" },
]

const STEPS = ["Loop in @ar for review", "Loop in @aria for review", "Ping @ken when ready"]

export default function MentionPickerDemo() {
  const [, setStep] = React.useState(0)
  const [text, setText] = React.useState(STEPS[0])
  const [picked, setPicked] = React.useState<string>("—")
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
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MentionPicker
        label="Message"
        options={PEOPLE}
        value={text}
        onValueChange={(next) => {
          setHanded(true)
          setText(next)
        }}
        onMentionSelect={(m) => {
          setHanded(true)
          setPicked(m.label)
        }}
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={
            "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none " +
            (picked === "—" ? "bg-brand" : "bg-rx-violet")
          }
        />
        Last pick @{picked}
      </p>
    </div>
  )
}
