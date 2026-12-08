import * as React from "react"

import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

function Toolbar({
  label = "Toolbar",
  className,
  children,
}: {
  label?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      role="toolbar"
      aria-label={label}
      aria-orientation="horizontal"
      data-slot="toolbar"
      className={cn(
        "flex w-fit items-center gap-1 rounded-xl bg-card p-1.5 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:-translate-y-px hover:shadow-[var(--shadow-modal)]",
        className,
      )}
    >
      {children}
    </div>
  )
}

function ToolbarSeparator({ className }: { className?: string }) {
  return (
    <Separator
      orientation="vertical"
      data-slot="toolbar-separator"
      className={cn("mx-1 h-5 w-px bg-border", className)}
    />
  )
}

export { Toolbar, ToolbarSeparator }
