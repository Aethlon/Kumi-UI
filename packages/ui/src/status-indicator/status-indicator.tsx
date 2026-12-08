import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

const statusDotVariants = cva("size-2 shrink-0 rounded-full", {
  variants: {
    status: {
      online: "bg-brand",
      busy: "bg-rx-amber s02-breathe",
      running: "bg-rx-amber s02-breathe",
      idle: "bg-muted-foreground",
      offline: "bg-muted-foreground/40",
      paused: "bg-rx-sky",
      error: "bg-rx-rose",
      complete: "bg-brand",
    },
  },
  defaultVariants: { status: "idle" },
})

type Status = NonNullable<VariantProps<typeof statusDotVariants>["status"]>

const DEFAULT_LABELS: Record<Status, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Error",
  complete: "Complete",
}

function StatusIndicator({
  className,
  status = "idle",
  label,
  showLabel = true,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusDotVariants> & {
    label?: string
    showLabel?: boolean
  }) {
  const resolved: Status = status ?? "idle"
  const resolvedLabel = label ?? DEFAULT_LABELS[resolved]
  return (
    <span
      data-slot="status-indicator"
      data-status={resolved}
      role="status"
      title={resolvedLabel}
      className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)}
      {...props}
    >
      <span aria-hidden className={statusDotVariants({ status: resolved })} />
      {showLabel ? (
        <span>{resolvedLabel}</span>
      ) : (
        <span className="sr-only">{resolvedLabel}</span>
      )}
    </span>
  )
}

export { StatusIndicator, statusDotVariants }
export type { Status }
