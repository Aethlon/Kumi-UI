import * as React from "react"
import { ArrowClockwise, Clock, PaperPlaneTilt } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { SendLaterProps } from "./send-later.types"
import { sendLaterVariants, type SendLaterVariantProps } from "./send-later.variants"

function formatWhen(when: Date | string): string {
  if (typeof when === "string") return when
  return when.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

function SendLater({
  message,
  scheduledFor,
  onUndo,
  onRestore,
  onSendNow,
  disabled,
  className,
  variant,
  size,
}: SendLaterProps & SendLaterVariantProps) {
  const [undone, setUndone] = React.useState(false)

  if (undone) {
    return (
      <div
        data-slot="send-later"
        data-state="undone"
        className={cn(sendLaterVariants({ variant, size }), "border-dashed bg-muted/45", className)}
      >
        <ArrowClockwise size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <p className="min-w-0 flex-1 font-normal text-muted-foreground">
          <span>Send later undone.</span>{" "}
          <span className="truncate">{message}</span>
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled}
          onClick={() => {
            setUndone(false)
            onRestore?.()
          }}
        >
          Restore
        </Button>
      </div>
    )
  }

  return (
    <div data-slot="send-later" data-state="queued" className={cn(sendLaterVariants({ variant, size }), className)}>
      <Clock size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-normal text-foreground">{message}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          Scheduled · {formatWhen(scheduledFor)}
        </p>
      </div>
      <Badge variant="outline" className="hidden shrink-0 font-dotmatrix sm:inline-flex">
        Queued
      </Badge>
      <div className="flex shrink-0 items-center gap-1">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={disabled}
          aria-label="Undo scheduled send"
          onClick={() => {
            setUndone(true)
            onUndo?.()
          }}
        >
          Undo
        </Button>
        <Button
          type="button"
          size="icon-sm"
          variant="secondary"
          disabled={disabled}
          aria-label="Send now instead"
          onClick={onSendNow}
        >
          <PaperPlaneTilt size={15} weight="light" aria-hidden />
        </Button>
      </div>
    </div>
  )
}

export { SendLater }
