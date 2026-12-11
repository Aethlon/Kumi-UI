import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@kumi/ui/table"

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

const RELAYS = [
  { id: "#A013F", name: "Reflow oven M2", state: "ONLINE", uptime: "99.2%" },
  { id: "USR-2291", name: "Lathe spindle", state: "MIRROR", uptime: "87.4%" },
  { id: "#B77C2", name: "Conveyor belt 4", state: "ONLINE", uptime: "100.0%" },
  { id: "USR-3108", name: "Press station 9", state: "STANDBY", uptime: "61.8%" },
]

export default function TableDemo() {
  const [selectedId, setSelectedId] = React.useState(RELAYS[0].id)
  const loop = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = RELAYS.findIndex((relay) => relay.id === current)
      return RELAYS[(index + 1) % RELAYS.length].id
    })
  })
  const selected = RELAYS.find((relay) => relay.id === selectedId) ?? RELAYS[0]

  const select = (id: string) => {
    loop.handOver()
    setSelectedId(id)
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full flex-col gap-2">
      <Table>
        <TableCaption>Relay telemetry, refreshed every 30s. Select a row to inspect it.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Relay</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Uptime</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {RELAYS.map((relay) => (
            <TableRow
              key={relay.id}
              data-state={relay.id === selectedId ? "selected" : undefined}
              tabIndex={0}
              aria-label={`${relay.name}, ${relay.state.toLowerCase()}, ${relay.uptime} uptime`}
              onClick={() => select(relay.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  select(relay.id)
                }
              }}
            >
              <TableCell className="font-dotmatrix">{relay.id}</TableCell>
              <TableCell className="text-foreground">{relay.name}</TableCell>
              <TableCell>
                <Badge variant={relay.state === "ONLINE" ? "default" : "secondary"}>
                  {relay.state}
                </Badge>
              </TableCell>
              <TableCell className="font-dotmatrix">{relay.uptime}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED {selected.id} · {selected.name.toUpperCase()} · {selected.state} · {selected.uptime}
      </p>
    </div>
  )
}
