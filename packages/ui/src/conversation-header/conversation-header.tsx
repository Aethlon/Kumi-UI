import * as React from "react"

import { Button } from "../button/button"
import { ChevronLeftIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function ConversationHeader({
  title,
  subtitle,
  badge,
  actions,
  onBack,
  className,
}: {
  title: string
  subtitle?: string
  badge?: React.ReactNode
  actions?: React.ReactNode
  onBack?: () => void
  className?: string
}) {
  return (
    <header
      data-slot="conversation-header"
      className={cn("flex items-center gap-2 px-2 py-2", className)}
    >
      {onBack ? (
        <Button variant="ghost" size="icon-sm" onClick={onBack} aria-label="Back to conversations" className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9">
          <ChevronLeftIcon />
        </Button>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        {subtitle ? (
          <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
      {badge}
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </header>
  )
}

export { ConversationHeader }
