import * as React from "react"

import { cn } from "@/lib/utils"

function SystemNotice({
  children,
  text,
  icon,
  className,
}: {
  children?: React.ReactNode
  text?: string
  icon?: React.ReactNode
  className?: string
}) {
  const content = children ?? text
  return (
    <div
      data-slot="system-notice"
      role="note"
      className={cn("flex items-center gap-3", className)}
    >
      <span aria-hidden className="h-px flex-1 bg-border/60" />
      <span className="inline-flex min-w-0 items-center gap-1.5">
        {icon ? (
          <span
            aria-hidden
            className="inline-flex shrink-0 items-center text-muted-foreground [&_svg]:size-3.5"
          >
            {icon}
          </span>
        ) : null}
        <span className="text-micro truncate">{content}</span>
      </span>
      <span aria-hidden className="h-px flex-1 bg-border/60" />
    </div>
  )
}

export { SystemNotice }
