import * as React from "react"

import { ReplyChain } from "@kumi/ui/reply-chain"

const ITEMS = [
  { id: "a", author: "Mira", text: "Can we ship at noon?", time: "09:10" },
  { id: "b", author: "You", text: "Final draft is ready.", time: "09:12" },
  { id: "c", author: "Mira", text: "Confirmed — shipping now.", time: "09:18" },
]

export default function ReplyChainExample() {
  const [currentId, setCurrentId] = React.useState("c")
  const current = ITEMS.find((i) => i.id === currentId)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ReplyChain items={ITEMS} currentId={currentId} onSelect={setCurrentId} />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">current: {current?.author} \u00b7 {currentId}</span>
    </div>
  )
}
