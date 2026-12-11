import * as React from "react"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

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
        "s02-pop-in flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none",
        className,
      )}
    >
      <header className="flex min-h-11 items-center gap-3 px-4 pt-3.5 pb-1">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </h3>
        {version ? (
          <Badge variant="secondary" className="gap-1.5 font-dotmatrix text-[0.6rem]">
            <span aria-hidden data-slot="artifact-version-dot" className="size-1.5 rounded-full bg-rx-violet" />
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
