import * as React from "react"

import { ReplyChain } from "@kumi/ui/reply-chain"

const ITEMS = [
  { id: "a", author: "Mira", text: "Can we ship at noon?", time: "09:10" },
  { id: "b", author: "You", text: "Final draft is ready.", time: "09:12" },
  { id: "c", author: "Mira", text: "Confirmed — shipping now.", time: "09:18" },
]

export default function ReplyChainExample() {
  const [currentId, setCurrentId] = React.useState("c")
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const current = ITEMS.find((i) => i.id === currentId)

  // Calm autoplay: walk the current highlight down the chain every 2.6s.
  // Pauses on hover/focus, hands over permanently on first selection.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const index = ITEMS.findIndex((i) => i.id === currentId)
      setCurrentId(ITEMS[(index + 1) % ITEMS.length].id)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, currentId])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ReplyChain
        items={ITEMS}
        currentId={currentId}
        onSelect={(id) => {
          setStopped(true)
          setCurrentId(id)
        }}
      />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">current: {current?.author} \u00b7 {currentId}</span>
    </div>
  )
}
