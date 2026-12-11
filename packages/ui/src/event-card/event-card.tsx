import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  InfoIcon as Info,
  ZapIcon as Lightning,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

const eventCardVariants = cva(
  "flex min-h-11 w-full max-w-xl items-start gap-3 rounded-2xl border border-border/35 bg-card text-left text-foreground shadow-[var(--shadow-card)] transition-[background-color,box-shadow,transform,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      density: {
        comfortable: "px-4 py-3.5",
        compact: "px-3 py-2.5",
      },
      interactive: {
        true: "cursor-pointer outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted active:scale-[0.99]",
        false: "",
      },
      selected: {
        true: "ring-1 ring-brand/60",
        false: "",
      },
    },
    defaultVariants: { density: "comfortable", interactive: false, selected: false },
  },
)

export type EventCardKind = "info" | "success" | "warning" | "error" | "event"

export interface EventCardProps
  extends VariantProps<typeof eventCardVariants> {
  title: string
  description?: string
  time: string
  kind?: EventCardKind
  meta?: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

const KIND_STYLES: Record<EventCardKind, { chip: string; label: string }> = {
  info: { chip: "bg-rx-sky/10 text-rx-sky", label: "Info" },
  success: { chip: "bg-rx-emerald/10 text-rx-emerald", label: "Success" },
  warning: { chip: "bg-rx-amber/10 text-rx-amber", label: "Warning" },
  error: { chip: "bg-rx-rose/10 text-rx-rose", label: "Error" },
  event: { chip: "bg-brand/10 text-brand", label: "Event" },
}

function KindIcon({ kind }: { kind: EventCardKind }) {
  switch (kind) {
    case "success":
      return <CheckCircle size={16} weight="light" aria-hidden />
    case "warning":
      return <Warning size={16} weight="light" aria-hidden />
    case "error":
      return <XCircle size={16} weight="light" aria-hidden />
    case "event":
      return <Lightning size={16} weight="light" aria-hidden />
    default:
      return <Info size={16} weight="light" aria-hidden />
  }
}

function EventCard({
  title,
  description,
  time,
  kind = "event",
  meta,
  selected = false,
  density,
  onClick,
  className,
}: EventCardProps) {
  const styles = KIND_STYLES[kind]
  const classes = cn(
    eventCardVariants({ density, interactive: Boolean(onClick), selected }),
    className,
  )
  const content = (
    <>
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-lg",
          styles.chip,
        )}
      >
        <KindIcon kind={kind} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-normal text-foreground">{title}</span>
          <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            {styles.label}
          </span>
        </span>
        {description ? (
          <span className="line-clamp-2 text-sm font-normal break-words text-muted-foreground">{description}</span>
        ) : null}
        {selected ? <span className="sr-only">selected</span> : null}
        {meta ? (
          <span className="truncate font-dotmatrix text-xs text-muted-foreground">{meta}</span>
        ) : null}
      </span>
      <time className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{time}</time>
    </>
  )

  if (onClick) {
    return (
      <button type="button" data-slot="event-card" className={classes} onClick={onClick} aria-pressed={selected || undefined}>
        {content}
      </button>
    )
  }

  return (
    <article data-slot="event-card" className={classes}>
      {content}
    </article>
  )
}

export { EventCard, eventCardVariants }
