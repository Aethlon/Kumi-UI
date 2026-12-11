import * as React from "react"

import { ConfidenceList, type ConfidenceItem } from "@kumi/ui/confidence-list"

import { Button } from "../../button/button"

/* Living preview: confidence values cycle deterministically, the loop
   pauses on hover/focus, hands over permanently on the first interaction
   (the filter toggle included), and stays static under
   prefers-reduced-motion. */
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

const STAGES: ConfidenceItem[][] = [
  [
    { id: "a", label: "Invoice #A-1042", confidence: 94, detail: "Extraction" },
    { id: "b", label: "Contract clause 4.2", confidence: 71, detail: "Classification" },
    { id: "c", label: "Support transcript 881", confidence: 43, detail: "Sentiment" },
    { id: "d", label: "Receipt upload", confidence: 28, detail: "OCR quality" },
  ],
  [
    { id: "a", label: "Invoice #A-1042", confidence: 88, detail: "Extraction" },
    { id: "b", label: "Contract clause 4.2", confidence: 79, detail: "Classification" },
    { id: "c", label: "Support transcript 881", confidence: 52, detail: "Sentiment" },
    { id: "d", label: "Receipt upload", confidence: 36, detail: "OCR quality" },
  ],
  [
    { id: "a", label: "Invoice #A-1042", confidence: 97, detail: "Extraction" },
    { id: "b", label: "Contract clause 4.2", confidence: 64, detail: "Classification" },
    { id: "c", label: "Support transcript 881", confidence: 38, detail: "Sentiment" },
    { id: "d", label: "Receipt upload", confidence: 22, detail: "OCR quality" },
  ],
]

export function ConfidenceListExample() {
  const [stage, setStage] = React.useState(0)
  const [reviewOnly, setReviewOnly] = React.useState(false)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))
  const all = STAGES[stage] ?? STAGES[0]
  const items = reviewOnly ? all.filter((item) => item.confidence < 50) : all

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ConfidenceList title="Extraction confidence" items={items} />
      <div className="flex justify-end">
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-pressed={reviewOnly}
          onClick={() => setReviewOnly((v) => !v)}
          className="max-sm:min-h-11"
        >
          {reviewOnly ? "Show all items" : "Needs review only"}
        </Button>
      </div>
    </div>
  )
}

export default ConfidenceListExample
