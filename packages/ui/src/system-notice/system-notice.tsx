import * as React from "react"

import { cn } from "@kumi/utils"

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
      className={cn("flex max-w-full min-w-0 items-center gap-3", className)}
    >
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/60" />
      <span
        key={typeof content === "string" ? content : undefined}
        className="inline-flex min-w-0 max-w-full items-center gap-1.5 animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
      >
        {icon ? (
          <span
            aria-hidden
            className="inline-flex shrink-0 items-center text-muted-foreground [&_svg]:size-3.5"
          >
            {icon}
          </span>
        ) : null}
        <span className="text-micro min-w-0 truncate">{content}</span>
      </span>
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/60" />
    </div>
  )
}

export { SystemNotice }
