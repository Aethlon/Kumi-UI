import * as React from "react"

import { cn } from "@/lib/utils"

function Conversation({
  header,
  composer,
  className,
  contentClassName,
  children,
}: {
  header?: React.ReactNode
  composer?: React.ReactNode
  className?: string
  contentClassName?: string
  children: React.ReactNode
}) {
  return (
    <section
      data-slot="conversation"
      aria-label="Conversation"
      className={cn("flex h-full min-h-0 w-full flex-col", className)}
    >
      {header ? <div className="shrink-0">{header}</div> : null}
      <div
        data-slot="conversation-content"
        className={cn("min-h-0 flex-1 overflow-y-auto", contentClassName)}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 py-6">
          {children}
        </div>
      </div>
      {composer ? (
        <div className="shrink-0">
          <div className="mx-auto w-full max-w-2xl px-4 pb-4">{composer}</div>
        </div>
      ) : null}
    </section>
  )
}

export { Conversation }
