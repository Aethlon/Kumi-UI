import type * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

function EmptyState({
  icon,
  title = "No runs yet",
  description = "Dispatch an agent task or connect a repository to start streaming live telemetry.",
  actionLabel = "New agent run",
  onAction,
  variant = "framed",
  className,
}: {
  icon?: React.ReactNode
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  variant?: "framed" | "bare"
  className?: string
}) {
  const pack = useIconPack()
  const InboxGlyph = resolveIcon("inbox", pack)

  return (
    <div
      data-slot="empty-state"
      data-variant={variant}
      className={cn(
        "s02-pop-in flex w-full max-w-md flex-col items-center gap-3 px-6 py-10 text-center [animation-duration:var(--duration-menu)] motion-reduce:animate-none",
        variant === "framed" && "rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="grid size-11 place-items-center rounded-xl bg-muted/65 text-foreground shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        {icon ?? <InboxGlyph size={20} aria-hidden />}
      </div>
      <div className="grid gap-1">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="max-w-[34ch] text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      {actionLabel ? (
        <Button
          size="sm"
          variant="secondary"
          onClick={onAction}
          className="mt-1 max-sm:min-h-11 active:scale-[0.98]"
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { EmptyState }
