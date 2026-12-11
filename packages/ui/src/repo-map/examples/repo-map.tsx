import * as React from "react"

import { RepoMap } from "@kumi/ui/repo-map"

const FILES = [
  { path: "packages/ui/src/agent-inbox/agent-inbox.tsx", lines: 240, agent: "Atlas", edited: true },
  { path: "packages/tokens/src/themes/dark.css", lines: 75, agent: "Docs", edited: true },
  { path: "packages/ui/src/search-input/search-input.tsx", lines: 110 },
  { path: "packages/ui/src/data-table/data-table.tsx", lines: 260 },
  { path: "apps/docs/src/Viewer.tsx", lines: 320 },
  { path: "packages/ui/src/button/button.tsx", lines: 60 },
]

export default function RepoMapDemo() {
  const [selectedPath, setSelectedPath] = React.useState<string | null>(FILES[0].path)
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
      setSelectedPath((current) => {
        const index = FILES.findIndex((file) => file.path === current)
        return FILES[(index + 1) % FILES.length].path
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="w-full max-w-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <RepoMap files={FILES} selectedPath={selectedPath} onSelectPath={setSelectedPath} />
    </div>
  )
}
