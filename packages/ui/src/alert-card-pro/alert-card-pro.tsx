import * as React from "react"
import {
  BellRingingIcon as BellRinging,
  CheckIcon as Check,
  TriangleAlertIcon as Warning,
  WarningOctagonIcon as WarningOctagon,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { alertCardProVariants, type AlertCardProVariantProps } from "./alert-card-pro.variants"
import type { AlertCardLevel, AlertCardProProps } from "./alert-card-pro.types"

const LEVEL_WORD: Record<AlertCardLevel, string> = {
  critical: "Critical",
  warning: "Warning",
  info: "Info",
}

const LEVEL_ICON: Record<AlertCardLevel, typeof BellRinging> = {
  critical: WarningOctagon,
  warning: Warning,
  info: BellRinging,
}

const LEVEL_CLASS: Record<AlertCardLevel, string> = {
  critical: "text-rx-rose",
  warning: "text-rx-amber",
  info: "text-rx-sky",
}

const LEVEL_BADGE_CLASS: Record<AlertCardLevel, string> = {
  critical: "bg-rx-rose/10 text-rx-rose",
  warning: "bg-rx-amber/10 text-rx-amber",
  info: "bg-rx-sky/10 text-rx-sky",
}

function AlertCardPro({
  className,
  variant = "default",
  size = "md",
  title,
  message,
  level = "warning",
  source,
  firedAt,
  acknowledged,
  acknowledgedBy,
  acknowledgedAt,
  onAcknowledge,
  acknowledgeLabel = "Acknowledge",
  disabled = false,
  children,
  ...props
}: AlertCardProProps & AlertCardProVariantProps) {
  const [internalAcked, setInternalAcked] = React.useState(false)
  const isAcked = acknowledged ?? internalAcked
  const Icon = LEVEL_ICON[level]
  const meta = [source, firedAt].filter((value): value is string => Boolean(value))

  function acknowledge() {
    if (isAcked || disabled) return
    if (acknowledged === undefined) setInternalAcked(true)
    onAcknowledge?.()
  }

  return (
    <div
      data-slot="alert-card-pro"
      data-level={level}
      data-acknowledged={isAcked || undefined}
      className={cn(
        alertCardProVariants({ variant, size }),
        "transition-[opacity,border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
        isAcked && "opacity-70",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 transition-colors duration-200 ease-[var(--ease-snappy)]"
          >
            <Icon
              key={level}
              size={16}
              weight="light"
              aria-hidden="true"
              className={cn("s02-pop-in", LEVEL_CLASS[level])}
            />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{title}</span>
            {meta.length > 0 ? (
              <span aria-live="polite" className="flex flex-wrap items-center gap-x-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {meta.map((value, index) => (
                  <span key={`${value}-${index}`} className="flex items-center gap-1.5">
                    {index > 0 ? <span aria-hidden>·</span> : null}
                    <span>{value}</span>
                  </span>
                ))}
              </span>
            ) : null}
          </span>
        </div>
        <Badge
          key={level}
          variant="outline"
          className={cn(
            "s02-pop-in shrink-0 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
            LEVEL_BADGE_CLASS[level],
          )}
        >
          {LEVEL_WORD[level]}
        </Badge>
      </div>

      {message ? (
        <p key={message} className="s02-pop-in text-sm text-muted-foreground">
          {message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {isAcked ? (
          <Button
            key="acked"
            type="button"
            variant="ghost"
            size="sm"
            disabled
            className="s02-pop-in min-h-11 shrink-0 gap-1.5 text-muted-foreground sm:min-h-8"
          >
            <Check
              size={14}
              weight="light"
              aria-hidden="true"
              data-icon="inline-start"
              className="s02-check-pop text-rx-emerald"
            />
            Acknowledged
          </Button>
        ) : (
          <Button
            key="ack"
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={acknowledge}
            className="s02-pop-in min-h-11 shrink-0 sm:min-h-8"
          >
            {acknowledgeLabel}
          </Button>
        )}
        {isAcked ? (
          <span
            key={`${acknowledgedBy}-${acknowledgedAt}`}
            aria-live="polite"
            className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            {acknowledgedBy ? `ACKED BY ${acknowledgedBy.toUpperCase()}` : "ACKED"}
            {acknowledgedAt ? ` · ${acknowledgedAt}` : ""}
          </span>
        ) : null}
      </div>

      {children}
    </div>
  )
}

export { AlertCardPro }
