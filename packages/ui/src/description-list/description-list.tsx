import * as React from "react"

import { cn } from "@kumi/utils"

function DescriptionList({
  className,
  children,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="description-list"
      className={cn("grid w-full min-w-0 gap-3", className)}
      {...props}
    >
      {children}
    </dl>
  )
}

function DescriptionItem({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="description-item"
      className={cn(
        "flex min-w-0 items-baseline justify-between gap-6 rounded-md px-1 py-0.5 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 motion-reduce:transition-none",
        className,
      )}
    >
      <dt className="text-micro shrink-0">{label}</dt>
      <dd className="min-w-0 text-right text-sm font-normal break-words text-foreground transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        {children}
      </dd>
    </div>
  )
}

export { DescriptionList, DescriptionItem }
