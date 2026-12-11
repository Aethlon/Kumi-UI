import * as React from "react"

import { cn } from "@kumi/utils"

function WidgetCard({
  title,
  action,
  footer,
  className,
  children,
}: {
  title: string
  action?: React.ReactNode
  footer?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      data-slot="widget-card"
      aria-label={title}
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        {action}
      </div>
      <div className="min-w-0">{children}</div>
      {footer}
    </section>
  )
}

export { WidgetCard }
