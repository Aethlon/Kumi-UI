import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent } from "../card/card"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@kumi/icons"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type ApprovalState = "pending" | "approved" | "denied"
type Risk = "low" | "medium" | "high"

const RISK_LABEL: Record<Risk, string> = {
  low: "LOW RISK",
  medium: "MEDIUM RISK",
  high: "HIGH RISK",
}

/* Risk is carried by the badge variant (monochrome, destructive = muted),
   never by a colored surface; the label spells the level out too. */
const RISK_VARIANT: Record<Risk, "outline" | "secondary" | "destructive"> = {
  low: "outline",
  medium: "secondary",
  high: "destructive",
}

/* The dot is the one colored indicator: emerald passes, amber cautions,
   rose stops. The badge keeps the printed level beside it. */
const RISK_DOT: Record<Risk, string> = {
  low: "bg-rx-emerald",
  medium: "bg-rx-amber",
  high: "bg-rx-rose",
}

const morphTransition = { ...easeSmooth, duration: 0.25 }

function ApprovalCard({
  title,
  description,
  command,
  risk = "medium",
  onApprove,
  onDeny,
  onUndo,
  variant = "card",
  className,
}: {
  title: string
  description?: string
  command?: string
  risk?: Risk
  onApprove?: () => void
  onDeny?: () => void
  onUndo?: () => void
  /** "plain" drops the Card chrome for embedding inside another surface. */
  variant?: "card" | "plain"
  className?: string
}) {
  const [state, setState] = React.useState<ApprovalState>("pending")
  const reduceMotion = useReducedMotion()

  function approve() {
    setState("approved")
    onApprove?.()
  }

  function deny() {
    setState("denied")
    onDeny?.()
  }

  function undo() {
    setState("pending")
    onUndo?.()
  }

  const approved = state === "approved"

  const prompt = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{title}</p>
        <Badge
          key={risk}
          variant={RISK_VARIANT[risk]}
          className="s02-pop-in shrink-0 gap-1 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]"
        >
          <span aria-hidden className={cn("size-1.5 rounded-full", RISK_DOT[risk])} />
          {RISK_LABEL[risk]}
        </Badge>
      </div>
      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}
      {command ? (
        <pre className="overflow-x-auto overscroll-contain rounded-lg bg-muted/50 p-3 font-dotmatrix text-xs text-foreground">
          {command}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button variant="secondary" size="sm" onClick={deny} className="min-h-11 flex-1 sm:min-h-8">
          Deny
        </Button>
        <Button size="sm" onClick={approve} className="min-h-11 flex-1 sm:min-h-8">
          Approve
        </Button>
      </div>
    </>
  )

  return (
    <motion.div
      layout={!reduceMotion}
      data-slot="approval-card"
      data-state={state}
      data-reduced-motion={reduceMotion ? "true" : undefined}
      transition={reduceMotion ? { duration: 0 } : morphTransition}
      className={cn("w-full", variant === "card" && "max-w-md", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "pending" ? (
          <motion.div
            key="pending"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={reduceMotion ? { duration: 0 } : morphTransition}
          >
            {variant === "card" ? (
              <Card data-slot="approval-card-panel" size="sm" className="w-full">
                <CardContent className="flex flex-col gap-3">{prompt}</CardContent>
              </Card>
            ) : (
              <div className="flex flex-col gap-3 rounded-xl bg-muted/40 p-3">{prompt}</div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={state}
            role="status"
            aria-live="polite"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={reduceMotion ? { duration: 0 } : morphTransition}
            className="flex w-full items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            {approved ? (
              <CheckIcon className="s02-check-pop size-4 shrink-0 text-rx-emerald" />
            ) : (
              <OctagonXIcon className="s02-check-pop size-4 shrink-0 text-rx-rose" />
            )}
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              {approved ? "Approved" : "Denied"} · {title}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              className="shrink-0 gap-1 text-muted-foreground"
            >
              <ChevronLeftIcon className="size-3.5" />
              Undo
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { ApprovalCard }
export type { ApprovalState, Risk }
