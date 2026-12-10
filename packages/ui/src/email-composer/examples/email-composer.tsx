import * as React from "react"

import { EmailComposer, type EmailComposerPayload } from "@kumi/ui/email-composer"

const PRESETS = [
  { to: "", subject: "", body: "" },
  { to: "mara@example.com", subject: "", body: "Window confirmed for Friday." },
  { to: "mara@example.com", subject: "Deploy window", body: "Window confirmed for Friday." },
]

export default function EmailComposerExample() {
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

  function record(kind: string, p: EmailComposerPayload) {
    setHanded(true)
    setLog((c) => [...c.slice(-3), `${kind}: ${p.to || "(no recipient)"} · ${p.subject || "(no subject)"}`])
  }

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
      <EmailComposer
        key={step}
        defaultTo={preset.to}
        defaultSubject={preset.subject}
        defaultBody={preset.body}
        onSubmit={(p) => record("sent", p)}
        onSaveDraft={(p) => record("draft", p)}
        onDiscard={() => {
          setHanded(true)
          setLog((c) => [...c.slice(-3), "discarded"])
        }}
      />
      {log.length ? (
        <ul className="flex flex-col gap-1" aria-label="Email activity">
          {log.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
