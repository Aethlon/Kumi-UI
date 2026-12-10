import * as React from "react"

import { CodeComposer, type CodeComposerPayload } from "@kumi/ui/code-composer"

const PRESETS = [
  {
    label: "TypeScript · reduce",
    language: "TypeScript",
    code: "const total = items.reduce((sum, item) => sum + item.price, 0)",
  },
  {
    label: "Python · generator",
    language: "Python",
    code: "total = sum(item.price for item in items)",
  },
  {
    label: "CSS · badge",
    language: "CSS",
    code: ".badge {\n  border-radius: 8px;\n  padding: 2px 6px;\n}",
  },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function CodeComposerExample() {
  const [sent, setSent] = React.useState<CodeComposerPayload[]>([])
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const preset = PRESETS[step] as (typeof PRESETS)[number]

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % PRESETS.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div key={step} className="s02-reveal">
        <CodeComposer
          defaultCode={preset.code}
          defaultLanguage={preset.language}
          onSubmit={(payload) => {
            setStopped(true)
            setSent((current) => [payload, ...current].slice(0, 2))
          }}
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {preset.label} · {sent.length} sent
      </p>
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted code prompts">
          {sent.map((payload, index) => (
            <li key={`${payload.language}-${index}`} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{payload.language}] {payload.prompt}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
