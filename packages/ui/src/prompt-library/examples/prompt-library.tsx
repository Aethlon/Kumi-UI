import * as React from "react"

import { PromptLibrary } from "@kumi/ui/prompt-library"

const TEMPLATES = [
  {
    id: "summarize",
    title: "Summarize",
    template: "Summarize {{topic}} for {{audience}} in a {{tone}} tone.",
  },
  {
    id: "draft-email",
    title: "Draft email",
    template:
      "Write a {{kind}} email to {{recipient}} about {{topic}}, keeping it under {{length}} words.",
  },
  {
    id: "review-code",
    title: "Review code",
    template: "Review this {{language}} snippet and flag risks in {{focus}}.",
  },
]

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

/* Living example: the active template advances every 2.8s so the variable
   grid, the assembled preview and the fill meter change together. Pauses on
   hover/focus, hands over for good on interaction, static under reduced motion. */
export default function PromptLibraryDemo() {
  const [used, setUsed] = React.useState("")
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setStep((current) => current + 1), 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  const active = TEMPLATES[step % TEMPLATES.length]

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
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="grid w-full max-w-2xl gap-3"
    >
      <PromptLibrary
        key={active.id}
        defaultTemplateId={active.id}
        onUse={(text) => setUsed(text)}
        templates={TEMPLATES}
      />
      {used ? (
        <p className="font-dotmatrix text-xs break-words text-muted-foreground">
          USED: {used}
        </p>
      ) : null}
    </div>
  )
}
