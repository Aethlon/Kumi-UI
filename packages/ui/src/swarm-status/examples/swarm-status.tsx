import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SwarmStatus, type SwarmStatusMember } from "@kumi/ui/swarm-status"

const INITIAL: SwarmStatusMember[] = [
  { id: "scout", name: "Scout", status: "running", task: "Mapping the workspace" },
  { id: "builder", name: "Builder", status: "running", task: "Patching the meter" },
  { id: "checker", name: "Checker", status: "waiting", task: "Awaiting a diff to review" },
  { id: "scribe", name: "Scribe", status: "done", task: "Drafted the release note" },
]

const SEQUENCE: SwarmStatusMember["status"][] = ["idle", "running", "waiting", "done"]

function nextStatus(status: SwarmStatusMember["status"]): SwarmStatusMember["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

export function SwarmStatusExample() {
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
      <SwarmStatus
        label="Release swarm"
        meta="UPDATED 08:42 · RUN R-1042"
        members={members}
        onAdvanceMember={(id) =>
          setMembers((prev) =>
            prev.map((m) => (m.id === id ? { ...m, status: nextStatus(m.status) } : m)),
          )
        }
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

export default SwarmStatusExample
