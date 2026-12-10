import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty/empty"
import { CheckIcon } from "@kumi/icons"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

interface ApprovalItem {
  id: string
  title: string
  detail?: string
  risk?: "low" | "medium" | "high"
}

const itemTransition = { ...easeSmooth, duration: 0.25 }

const RISK_DOT: Record<NonNullable<ApprovalItem["risk"]>, string> = {
  low: "bg-rx-emerald",
  medium: "bg-rx-amber",
  high: "bg-rx-rose",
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
  const [lastDecision, setLastDecision] = React.useState<"approved" | "denied" | null>(null)
  const reduceMotion = useReducedMotion()
  const current = items[index]

  if (!current) {
    return (
      <Empty className={cn("s02-pop-in w-full max-w-md border-0 py-6", className)}>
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
    setLastDecision(approved ? "approved" : "denied")
    setIndex((value) => value + 1)
  }

  return (
    <div
      data-slot="approval-queue"
      data-index={index}
      data-last-decision={lastDecision ?? undefined}
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center justify-between">
        <p className="text-micro">Approvals</p>
        <p
          key={`${index}-${items.length}`}
          className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums"
        >
          {index + 1} / {items.length}
        </p>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          data-item-id={current.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={reduceMotion ? { duration: 0 } : itemTransition}
          className="flex flex-col gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{current.title}</p>
            {current.risk ? (
              <Badge
                key={current.risk}
                variant="secondary"
                className={cn(
                  "s02-pop-in gap-1 font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
                  current.risk === "high" && "bg-rx-rose/10 text-rx-rose",
                  current.risk === "medium" && "bg-rx-amber/10 text-rx-amber",
                )}
              >
                <span aria-hidden className={cn("size-1.5 rounded-full", RISK_DOT[current.risk])} />
                {current.risk.toUpperCase()}
              </Badge>
            ) : null}
          </div>
          {current.detail ? (
            <p className="text-sm font-normal text-muted-foreground">{current.detail}</p>
          ) : null}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="min-h-11 flex-1 sm:min-h-7"
              onClick={() => decide(false)}
            >
              Deny
            </Button>
            <Button
              size="sm"
              className="min-h-11 flex-1 sm:min-h-7"
              onClick={() => decide(true)}
            >
              <CheckIcon />
              Approve
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export { ApprovalQueue }
export type { ApprovalItem }
