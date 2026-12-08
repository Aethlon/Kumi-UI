import * as React from "react"

import { cn } from "@/lib/utils"

function DescriptionList({
  className,
  children,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="description-list"
      className={cn("grid gap-3", className)}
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
      className={cn("flex items-baseline justify-between gap-6", className)}
    >
      <dt className="text-micro shrink-0">{label}</dt>
      <dd className="min-w-0 text-right text-sm font-normal text-foreground">
        {children}
      </dd>
    </div>
  )
}

export { DescriptionList, DescriptionItem }
