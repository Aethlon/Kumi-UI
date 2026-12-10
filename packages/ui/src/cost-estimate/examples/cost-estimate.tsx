import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CostEstimate } from "@kumi/ui/cost-estimate"
import { Textarea } from "@kumi/ui/textarea"

const TIERS = [
  { label: "Haiku · $0.001/1k", rate: 0.001 },
  { label: "Sonnet · $0.003/1k", rate: 0.003 },
  { label: "Opus · $0.015/1k", rate: 0.015 },
] as const

export function CostEstimateExample() {
  const [text, setText] = React.useState(
    "Draft a launch announcement for the new composer components, in a calm telemetry tone.",
  )
  const [tier, setTier] = React.useState<(typeof TIERS)[number]>(TIERS[1])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(1)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % TIERS.length
      setTier(TIERS[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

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
      <label htmlFor="cost-draft" className="text-sm font-normal text-foreground">
        Draft
      </label>
      <Textarea
        id="cost-draft"
        value={text}
        onChange={(event) => {
          setHanded(true)
          setText(event.target.value)
        }}
        rows={3}
      />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Model rate tier">
        {TIERS.map((option) => (
          <Button
            key={option.label}
            type="button"
            size="xs"
            variant={tier.label === option.label ? "default" : "secondary"}
            aria-pressed={tier.label === option.label}
            className="min-h-11 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-6"
            onClick={() => {
              setHanded(true)
              setTier(option)
            }}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <CostEstimate text={text} ratePer1K={tier.rate} budget={0.05} />
    </div>
  )
}

export default CostEstimateExample
