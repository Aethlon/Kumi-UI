import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function Artifact({
  title,
  version,
  actions,
  footer,
  className,
  children,
}: {
  title: string
  version?: string
  actions?: React.ReactNode
  footer?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      data-slot="artifact"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <header className="flex items-center gap-3 px-4 pt-3.5 pb-1">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </h3>
        {version ? (
          <Badge variant="secondary" className="font-dotmatrix text-[0.6rem]">
            {version}
          </Badge>
        ) : null}
        {actions}
      </header>
      <div className="min-w-0 px-4 pb-4">{children}</div>
      {footer ? (
        <footer className="bg-muted/40 px-4 py-2.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          {footer}
        </footer>
      ) : null}
    </section>
  )
}

export { Artifact }
