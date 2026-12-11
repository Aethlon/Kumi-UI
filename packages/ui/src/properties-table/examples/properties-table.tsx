import * as React from "react"

import { PropertiesTable, type PropertyRow } from "@kumi/ui/properties-table"

const INITIAL: PropertyRow[] = [
  { id: "name", label: "Display name", value: "Reflow oven M2" },
  { id: "code", label: "Asset code", value: "OVN-0042", editable: false, hint: "Assigned by provisioning; cannot be renamed." },
  { id: "zone", label: "Zone", value: "Hall A - Bay 3" },
  { id: "owner", label: "Owner", value: "Maintenance" },
]

const OWNERS = ["Maintenance", "Facilities", "Line leads"] as const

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

export function PropertiesTableExample() {
  const [properties, setProperties] = React.useState(INITIAL)
  const ownerRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    ownerRef.current = (ownerRef.current + 1) % OWNERS.length
    const owner = OWNERS[ownerRef.current]
    setProperties((current) =>
      current.map((row) => (row.id === "owner" ? { ...row, value: owner } : row)),
    )
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <PropertiesTable
        caption="Asset properties"
        properties={properties}
        onValueChange={(id, value) => {
          loop.handOver()
          setProperties((current) =>
            current.map((row) => (row.id === id ? { ...row, value } : row)),
          )
        }}
      />
    </div>
  )
}

export default PropertiesTableExample
