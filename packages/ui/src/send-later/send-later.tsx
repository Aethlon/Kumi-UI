import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ClockIcon as Clock,
  PaperPlaneTiltIcon as PaperPlaneTilt,
} from "@kumi/icons"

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

/*
 * SendLater — the queued-state row after scheduling. Undo morphs the same row
 * into its undone state (dashed muted shell, Restore action) instead of
 * swapping in a different element, so the change can be followed by the eye.
 */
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

  return (
    <div
      data-slot="send-later"
      data-state={undone ? "undone" : "queued"}
      className={cn(
        sendLaterVariants({ variant, size }),
        "transition-[background-color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        undone && "border-dashed bg-muted/45",
        className,
      )}
    >
      <span key={undone ? "undone" : "queued"} className="s02-check-pop flex shrink-0 motion-reduce:animate-none">
        {undone ? (
          <ArrowClockwise size={16} weight="light" aria-hidden className="text-muted-foreground" />
        ) : (
          <Clock size={16} weight="light" aria-hidden className="text-brand" />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-normal text-foreground">{message}</p>
        <p
          key={undone ? "undone-label" : "queued-label"}
          className="s02-list-in font-dotmatrix text-xs text-muted-foreground"
        >
          <span>
            {undone
              ? "Send later undone."
              : `Scheduled · ${formatWhen(scheduledFor)}`}
          </span>
        </p>
      </div>
      <Badge
        variant="outline"
        className={cn(
          "hidden shrink-0 font-dotmatrix transition-[color,border-color] duration-200 ease-[var(--ease-snappy)] sm:inline-flex",
          undone ? "text-muted-foreground" : "text-foreground",
        )}
      >
        {undone ? "Undone" : "Queued"}
      </Badge>
      <div className="flex shrink-0 items-center gap-1">
        {undone ? (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={disabled}
            onClick={() => {
              setUndone(false)
              onRestore?.()
            }}
            className="max-sm:min-h-11"
          >
            Restore
          </Button>
        ) : (
          <>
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
              className="transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11"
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
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <PaperPlaneTilt size={15} weight="light" aria-hidden />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

export { SendLater }
