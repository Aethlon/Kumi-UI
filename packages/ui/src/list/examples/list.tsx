import * as React from "react"
import {
  SettingsIcon as Gear,
  ActivityIcon as Pulse,
  RocketLaunchIcon as RocketLaunch,
} from "@kumi/icons"

import { List, ListItem } from "@kumi/ui/list"
import { StatusIndicator } from "@kumi/ui/status-indicator"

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

const ROW_IDS = ["relay", "deployments", "settings"] as const

export default function ListDemo() {
  const [activeId, setActiveId] = React.useState<string>("relay")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ROW_IDS.length
    setActiveId(ROW_IDS[indexRef.current])
  })

  const select = (id: string) => {
    loop.handOver()
    setActiveId(id)
  }

  return (
    <div {...loop.loopProps} className="w-full max-w-sm rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
      <List>
        <ListItem
          active={activeId === "relay"}
          title="Relay 0420"
          description="Primary uplink · 08:41:32"
          leading={<Pulse weight="light" />}
          trailing={<StatusIndicator status="online" showLabel={false} />}
          onClick={() => select("relay")}
        />
        <ListItem
          active={activeId === "deployments"}
          title="Deployments"
          description="Last release 12 min ago"
          leading={<RocketLaunch weight="light" />}
          onClick={() => select("deployments")}
        />
        <ListItem
          active={activeId === "settings"}
          title="Settings"
          description="Workspace preferences"
          leading={<Gear weight="light" />}
          onClick={() => select("settings")}
        />
      </List>
    </div>
  )
}
