import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type HandoffStatus = "pending" | "accepted" | "working"

const STATUS_META: Record<HandoffStatus, { label: string; className?: string }> = {
  pending: { label: "PENDING" },
  accepted: { label: "ACCEPTED" },
  working: { label: "WORKING", className: "bg-brand/10 text-brand" },
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AgentTile({ name, label }: { name: string; label: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-dotmatrix text-xs text-foreground"
      >
        {initials(name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-normal text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-normal text-foreground">{name}</p>
      </div>
    </div>
  )
}

function HandoffCard({
  from,
  to,
  task,
  status = "pending",
  onAccept,
  className,
}: {
  from: string
  to: string
  task: string
  status?: HandoffStatus
  onAccept?: () => void
  className?: string
}) {
  const [current, setCurrent] = React.useState<HandoffStatus>(status)
  const meta = STATUS_META[current]

  function accept() {
    if (current !== "pending") return
    setCurrent("working")
    onAccept?.()
  }

  return (
    <div
      data-slot="handoff-card"
      data-state={current}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <AgentTile name={from} label="From" />
        <ArrowRight size={16} weight="light" className="shrink-0 text-muted-foreground" />
        <AgentTile name={to} label="To" />
        <Badge
          variant="secondary"
          className={cn("ml-auto shrink-0 font-dotmatrix text-[0.6rem]", meta.className)}
        >
          {meta.label}
        </Badge>
      </div>
      <p className="text-sm font-normal text-muted-foreground">{task}</p>
      {current === "pending" ? (
        <div className="flex justify-end">
          <Button size="sm" onClick={accept}>
            Accept handoff
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { HandoffCard }
export type { HandoffStatus }
