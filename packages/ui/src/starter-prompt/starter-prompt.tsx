import * as React from "react"

import { cn } from "@kumi/utils"

function StarterPrompt({
  icon,
  title,
  description,
  onClick,
  disabled = false,
  className,
  "aria-label": ariaLabel,
}: {
  icon?: React.ReactNode
  title: string
  description?: string
  onClick?: () => void
  disabled?: boolean
  className?: string
  "aria-label"?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-slot="starter-prompt"
      data-disabled={disabled || undefined}
      className={cn(
        "flex min-h-11 flex-col items-start gap-2 rounded-2xl bg-card p-4 text-left shadow-[var(--shadow-card)] outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px motion-safe:hover:scale-[1.015] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
        className,
      )}
    >
      {icon ? (
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0">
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
      className={cn("grid min-w-0 gap-3 sm:grid-cols-2", className)}
    >
      {children}
    </div>
  )
}

export { StarterPrompt, StarterPromptGroup }
