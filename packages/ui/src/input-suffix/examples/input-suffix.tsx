import * as React from "react"

import { Button } from "@kumi/ui/button"
import { InputSuffix } from "@kumi/ui/input-suffix"

const WEIGHTS = ["72.5", "68.0", "80.2"]

function InputSuffixExample() {
  const [, setStep] = React.useState(0)
  const [weight, setWeight] = React.useState(WEIGHTS[0])
  const [domain, setDomain] = React.useState("aethlon")
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % WEIGHTS.length
        setWeight(WEIGHTS[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <InputSuffix
        label="Body weight"
        hint="Recorded in kilograms"
        suffix="kg"
        value={weight}
        inputMode="decimal"
        onChange={(event) => {
          setHanded(true)
          setWeight(event.target.value)
        }}
      />
      <InputSuffix
        label="Workspace domain"
        suffix={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => {
              setHanded(true)
              setDomain("")
            }}
          >
            Clear
          </Button>
        }
        value={domain}
        onChange={(event) => {
          setHanded(true)
          setDomain(event.target.value)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"weight=" + (weight || "—") + " kg · " + (domain || "—") + ".kumi.app"}
      </p>
    </div>
  )
}

export { InputSuffixExample }
export default InputSuffixExample
