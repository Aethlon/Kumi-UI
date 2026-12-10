import * as React from "react"

import { QuickComposer } from "@kumi/ui/quick-composer"

const DRAFTS = ["On my way", "Confirming the deploy window", "Thanks - will follow up"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function QuickComposerExample() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [voice, setVoice] = React.useState(false)
  const [draftIndex, setDraftIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    if (!value.trim()) {
      setValue(DRAFTS[draftIndex % DRAFTS.length])
    } else {
      setSent((current) => [...current, value.trim()])
      setValue("")
      setDraftIndex((current) => current + 1)
    }
  })
  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <QuickComposer
        value={value}
        onValueChange={setValue}
        onAttach={() => setSent((c) => [...c, "attach requested"])}
        onVoiceToggle={setVoice}
        onSubmit={(text) => {
          setSent((c) => [...c, text])
          setValue("")
        }}
      />
      <p className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] text-muted-foreground" role="status">
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        {voice ? "MIC ON" : "MIC OFF"}
      </p>
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Quick messages">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
