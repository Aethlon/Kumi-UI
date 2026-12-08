import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface ApprovalItem {
  id: string
  title: string
  detail?: string
  risk?: "low" | "medium" | "high"
}

function ApprovalQueue({
  items,
  onApprove,
  onDeny,
  className,
}: {
  items: ApprovalItem[]
  onApprove?: (item: ApprovalItem) => void
  onDeny?: (item: ApprovalItem) => void
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const current = items[index]

  if (!current) {
    return (
      <Empty className={cn("w-full max-w-md border-0 py-6", className)}>
        <EmptyHeader>
          <EmptyTitle>Queue clear</EmptyTitle>
          <EmptyDescription>Nothing is waiting for your decision.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  function decide(approved: boolean) {
    if (approved) onApprove?.(current)
    else onDeny?.(current)
    setIndex((value) => value + 1)
  }

  return (
    <div
      data-slot="approval-queue"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center justify-between">
        <p className="text-micro">Approvals</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {index + 1} / {items.length}
        </p>
      </div>
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{current.title}</p>
        {current.risk ? (
          <Badge
            variant="secondary"
            className={cn(
              "font-dotmatrix text-[0.6rem]",
              current.risk === "high" && "bg-rx-rose/10 text-rx-rose",
              current.risk === "medium" && "bg-rx-amber/10 text-rx-amber",
            )}
          >
            {current.risk.toUpperCase()}
          </Badge>
        ) : null}
      </div>
      {current.detail ? (
        <p className="text-sm font-normal text-muted-foreground">{current.detail}</p>
      ) : null}
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" className="flex-1" onClick={() => decide(false)}>
          Deny
        </Button>
        <Button size="sm" className="flex-1" onClick={() => decide(true)}>
          <CheckIcon />
          Approve
        </Button>
      </div>
    </div>
  )
}

export { ApprovalQueue }
export type { ApprovalItem }
