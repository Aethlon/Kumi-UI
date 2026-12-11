import * as React from "react"

import { OptionSelectorCard } from "@kumi/ui/option-selector-card"

const OPTIONS = [
  { value: "careful", title: "Careful", description: "Ask before every tool call" },
  { value: "balanced", title: "Balanced", description: "Ask before writes, run reads freely" },
  { value: "hands-off", title: "Hands-off", description: "Run everything, report afterwards" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: the selection steps through every option every 2.6s,
   pausing on hover/focus and handing over permanently on the first pick. */
export default function OptionSelectorCardDemo() {
  const [value, setValue] = React.useState("balanced")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setValue((current) => {
        const index = OPTIONS.findIndex((option) => option.value === current)
        return OPTIONS[(index + 1) % OPTIONS.length]?.value ?? "balanced"
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <OptionSelectorCard
        options={OPTIONS}
        value={value}
        onValueChange={(next) => {
          setStopped(true)
          setValue(next)
        }}
      />
    </div>
  )
}
