import * as React from "react"

import { SnippetPicker } from "@kumi/ui/snippet-picker"

const IDS = ["fetch", "debounce", "sql", "curl"]

/* Living preview: moves the selection down the snippet list on a calm cadence
   so the row highlight, check pop and preview swap are visible. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
export function SnippetPickerExample() {
  const [selectedId, setSelectedId] = React.useState(IDS[0])
  const [draft, setDraft] = React.useState("")
  const indexRef = React.useRef(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      indexRef.current = (indexRef.current + 1) % IDS.length
      setSelectedId(IDS[indexRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <SnippetPicker
        label="Insert a snippet"
        value={selectedId}
        onValueChange={setSelectedId}
        draftValue={draft}
        onDraftValueChange={setDraft}
      />
      <SnippetPicker label="Disabled" disabled />
    </div>
  )
}

export default SnippetPickerExample
