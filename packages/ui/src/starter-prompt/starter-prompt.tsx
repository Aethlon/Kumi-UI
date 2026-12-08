import * as React from "react"

import { cn } from "@kumi/utils"

function StarterPrompt({
  icon,
  title,
  description,
  onClick,
  className,
}: {
  icon?: React.ReactNode
  title: string
  description?: string
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-slot="starter-prompt"
      className={cn(
        "flex flex-col items-start gap-2 rounded-2xl bg-card p-4 text-left shadow-[var(--shadow-card)] outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-[1.015] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.985]",
        className,
      )}
    >
      {icon ? (
        <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-4">
          {icon}
        </span>
      ) : null}
      <span>
        <span className="block text-sm font-normal text-foreground">{title}</span>
        {description ? (
          <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
    </button>
  )
}

function StarterPromptGroup({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      data-slot="starter-prompt-group"
      className={cn("grid gap-3 sm:grid-cols-2", className)}
    >
      {children}
    </div>
  )
}

export { StarterPrompt, StarterPromptGroup }
