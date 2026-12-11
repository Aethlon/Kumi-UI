import * as React from "react"
import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type HandoffStatus = "pending" | "accepted" | "working"

const STATUS_META: Record<HandoffStatus, { label: string; className: string }> = {
  pending: { label: "PENDING", className: "bg-rx-amber/12 text-rx-amber ring-1 ring-rx-amber/25" },
  accepted: { label: "ACCEPTED", className: "bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25" },
  working: { label: "WORKING", className: "bg-brand/12 text-brand ring-1 ring-brand/25" },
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
        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-dotmatrix text-xs text-foreground ring-1 ring-border/30 transition-colors duration-200 ease-[var(--ease-snappy)]"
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
        "group flex w-full max-w-md flex-col gap-3 rounded-2xl border border-transparent bg-card p-4 shadow-[var(--shadow-card)] transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] hover:border-border/50 motion-safe:hover:-translate-y-px motion-reduce:transition-none",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <AgentTile name={from} label="From" />
        <ArrowRight
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] group-data-[state=working]:translate-x-1 group-data-[state=working]:text-brand group-data-[state=accepted]:translate-x-1 group-data-[state=accepted]:text-rx-emerald"
        />
        <AgentTile name={to} label="To" />
        <span aria-live="polite" className="ml-auto shrink-0">
          <Badge
            key={current}
            variant="secondary"
            className={cn("s02-check-pop font-dotmatrix text-[0.6rem] motion-reduce:animate-none", meta.className)}
          >
            {meta.label}
          </Badge>
        </span>
      </div>
      <p className="text-sm font-normal text-muted-foreground">{task}</p>
      <div
        data-open={current === "pending"}
        aria-hidden={current !== "pending"}
        inert={current !== "pending"}
        className={cn(
          "grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          current !== "pending" && "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex justify-end pt-0.5">
            <Button size="sm" onClick={accept} className="min-h-11 active:scale-[0.98] sm:min-h-7">
              Accept handoff
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { HandoffCard }
export type { HandoffStatus }
