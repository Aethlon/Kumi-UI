import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SwarmPanel, type SwarmPanelMember } from "@kumi/ui/swarm-panel"

const INITIAL: SwarmPanelMember[] = [
  { id: "scout", name: "Scout", role: "RESEARCH", status: "running", task: "Mapping the workspace", meta: "R-1042 · 02:18" },
  { id: "builder", name: "Builder", role: "CODER", status: "running", task: "Patching the meter", meta: "R-1042 · 01:47" },
  { id: "checker", name: "Checker", role: "REVIEWER", status: "waiting", task: "Awaiting a diff to review", meta: "R-1042 · 00:31" },
  { id: "scribe", name: "Scribe", role: "RESEARCHER", status: "done", task: "Drafted the release note", meta: "R-1042 · 03:02" },
]

const SEQUENCE: SwarmPanelMember["status"][] = ["idle", "running", "waiting", "done"]

function nextStatus(status: SwarmPanelMember["status"]): SwarmPanelMember["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

export function SwarmPanelExample() {
  const [members, setMembers] = React.useState(INITIAL)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setMembers((prev) => {
        const target =
          prev.find((member) => member.status === "running") ??
          prev.find((member) => member.status === "waiting") ??
          prev[0]
        if (!target) return prev
        return prev.map((member) =>
          member.id === target.id ? { ...member, status: nextStatus(member.status) } : member,
        )
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  const advance = (id: string) =>
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: nextStatus(m.status) } : m)),
    )

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SwarmPanel
        title="Release swarm"
        subtitle="Four agents on run R-1042 — advance a member to cycle its status"
        members={members}
        onAdvanceMember={advance}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setMembers(INITIAL)}>
          Reset swarm
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {auto ? "AUTO" : "MANUAL"} / {members.length} MEMBERS
        </p>
      </div>
    </div>
  )
}

export function SwarmPanelEmptyExample() {
  return (
    <SwarmPanel title="Release swarm" subtitle="No agents have joined this run yet" members={[]} />
  )
}

export default SwarmPanelExample
