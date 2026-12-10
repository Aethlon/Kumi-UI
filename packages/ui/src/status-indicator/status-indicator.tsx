import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

/* One hue per meaning (INTERACTION-CONTRACT §7): emerald = healthy/done,
   amber = needs attention, sky = neutral live, rose = failed, brand = the
   active path, muted = idle/offline. Every state also prints its word. */
const statusDotVariants = cva(
  "size-2 shrink-0 rounded-full transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      status: {
        online: "bg-rx-emerald",
        busy: "bg-rx-amber s02-breathe",
        running: "bg-brand s02-breathe",
        idle: "bg-muted-foreground",
        offline: "bg-muted-foreground/40",
        paused: "bg-rx-sky",
        error: "bg-rx-rose",
        complete: "bg-rx-emerald",
      },
    },
    defaultVariants: { status: "idle" },
  },
)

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
      className={cn(
        "inline-flex items-center gap-2 text-sm font-normal text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        data-slot="status-indicator-dot"
        className={statusDotVariants({ status: resolved })}
      />
      <span key={resolvedLabel} className="s02-list-in">
        <span className={showLabel ? undefined : "sr-only"}>{resolvedLabel}</span>
      </span>
    </span>
  )
}

// oxlint-disable-next-line react/only-export-components -- the cva map is part of the public contract; the variants module re-exports it from here.
export { StatusIndicator, statusDotVariants }
export type { Status }
