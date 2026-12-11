import * as React from "react"

import { SettingsView } from "@kumi/ui/settings-view"
import type { SettingsViewSection } from "@kumi/ui/settings-view"

const BASE_SECTIONS: SettingsViewSection[] = [
  {
    id: "workspace",
    title: "Workspace",
    description: "Defaults for everyone in this workspace.",
    rows: [
      { id: "deploys", label: "Auto-deploy on merge", description: "Ship main after checks pass", checked: true },
      { id: "previews", label: "Preview environments", description: "Ephemeral URL per pull request", checked: true },
      { id: "compact", label: "Compact density", description: "Locked by workspace policy", checked: false, disabled: true },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    rows: [
      { id: "failures", label: "Failure alerts", description: "Pipeline and deploy failures", checked: true },
      { id: "region", label: "Primary region", value: "EU-WEST-1" },
    ],
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function SettingsViewExample() {
  const [last, setLast] = React.useState("none")
  const [sections, setSections] = React.useState<SettingsViewSection[]>(BASE_SECTIONS)
  const loop = useLivingLoop(() => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === "workspace"
          ? {
              ...section,
              rows: section.rows.map((row) =>
                row.id === "previews" ? { ...row, checked: !(row.checked ?? false) } : row,
              ),
            }
          : section,
      ),
    )
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <SettingsView
        sections={sections}
        onRowChange={(_sectionId, row, checked) => {
          loop.handOver()
          setLast(`${row.id}=${checked ? "on" : "off"}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { SettingsViewExample }
export default SettingsViewExample
