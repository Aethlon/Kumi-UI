import * as React from "react"

import { ModelSelector } from "@kumi/ui/model-selector"

const MODELS = [
  { value: "deepseek-flash", label: "DeepSeek Flash", provider: "DeepSeek", detail: "128K" },
  { value: "deepseek-pro", label: "DeepSeek Pro", provider: "DeepSeek", detail: "128K" },
  { value: "gpt-mini", label: "GPT Mini", provider: "OpenAI", detail: "200K" },
]

const ORDER = MODELS.map((model) => model.value)

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the chosen model advances every 2.8s so the trigger label
   and provider readout tween along. Pauses on hover/focus, hands over for good
   on the first pointer or key press, and stays static under reduced motion. */
export default function ModelSelectorDemo() {
  const [value, setValue] = React.useState(ORDER[0])
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      setValue((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  const active = MODELS.find((model) => model.value === value)

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
    >
      <ModelSelector
        models={MODELS}
        value={value}
        onValueChange={(next) => {
          setHandedOver(true)
          setValue(next)
        }}
      />
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
        {active ? `${active.provider} · ${active.label}` : "no model selected"}
      </p>
    </div>
  )
}
