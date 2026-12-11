import * as React from "react"
import { SparkleIcon as Sparkle } from "@kumi/icons"

import { useDemoValues } from "@kumi/ui/playground"
import { TemplateCard } from "@kumi/ui/template-card"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const VARIABLE_SETS = [
  { tone: "brief", topic: "signup webhooks", audience: "backend engineers" },
  { tone: "detailed", topic: "invoice retries", audience: "support leads" },
  { tone: "plain-language", topic: "deploy failures", audience: "on-call operators" },
]

export default function TemplateCardDemo() {
  const v = useDemoValues<{ variant: "default" | "quiet"; disabled: boolean }>("template-card")
  const [setIndex, setSetIndex] = React.useState(0)
  const loop = useLivingLoop(() => setSetIndex((index) => index + 1))
  const values = VARIABLE_SETS[setIndex % VARIABLE_SETS.length]

  return (
    <div {...loop.loopProps} className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Variables {setIndex % VARIABLE_SETS.length + 1}/{VARIABLE_SETS.length}
      </p>

      <TemplateCard
        variant={v.variant}
        disabled={v.disabled}
        title="Incident explainer"
        category="Support"
        icon={<Sparkle weight="light" />}
        template="Write a {tone} explainer about {topic} for {audience}. Keep it under 120 words."
        values={values}
        useCount={1284}
      />

      <TemplateCard
        variant="quiet"
        size="compact"
        title="Empty draft"
        category="Draft"
        template=""
        useCount={0}
      />
    </div>
  )
}
