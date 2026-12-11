import * as React from "react"

import { DomTree } from "@kumi/ui/dom-tree"
import type { DomTreeNode } from "@kumi/ui/dom-tree"

const NODES: DomTreeNode[] = [
  { id: "html", tag: "html", attributes: { lang: "en" }, children: [
    { id: "body", tag: "body", children: [
      { id: "main", tag: "main", attributes: { id: "app", class: "shell" }, children: [
        { id: "h1", tag: "h1", text: "Checkout" },
        { id: "form", tag: "form", attributes: { method: "post" }, children: [
          { id: "email", tag: "input", attributes: { type: "email", name: "email" } },
          { id: "pay", tag: "button", attributes: { type: "submit" }, text: "Pay now" },
        ]},
      ]},
    ]},
  ]},
]

const SEQUENCE = ["main", "form", "email", "body"]

export default function DomTreeDemo() {
  const [last, setLast] = React.useState("—")
  const [selectedId, setSelectedId] = React.useState("main")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setSelectedId((value) => {
        const index = SEQUENCE.indexOf(value)
        return SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <DomTree
        title="Elements"
        nodes={NODES}
        selectedId={selectedId}
        defaultExpandedIds={["html", "body", "main", "form"]}
        onSelectNode={(n) => setLast(n.tag)}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
