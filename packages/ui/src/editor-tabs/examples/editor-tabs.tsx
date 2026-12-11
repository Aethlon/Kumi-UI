import * as React from "react"

import { EditorTabs } from "@kumi/ui/editor-tabs"

export default function EditorTabsDemo() {
  const [tabs, setTabs] = React.useState([
    { id: "1", label: "settings.tsx", dirty: true },
    { id: "2", label: "tokens.ts" },
    { id: "3", label: "App.tsx" },
  ])
  const [activeId, setActiveId] = React.useState("1")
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
    if (paused || handedOver || reducedMotion || tabs.length === 0) return undefined
    const id = window.setInterval(() => {
      setActiveId((value) => {
        const index = tabs.findIndex((tab) => tab.id === value)
        return tabs[(index + 1) % tabs.length]?.id ?? value
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion, tabs])

  return (
    <div
      className="w-full max-w-md rounded-2xl bg-muted/30 p-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <EditorTabs
        tabs={tabs}
        activeId={activeId}
        onChange={setActiveId}
        onClose={(id) => {
          setTabs((current) => {
            const next = current.filter((tab) => tab.id !== id)
            if (id === activeId) setActiveId(next[0]?.id ?? "")
            return next
          })
        }}
      />
    </div>
  )
}
