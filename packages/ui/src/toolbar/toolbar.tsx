import * as React from "react"

import { Separator } from "../separator/separator"
import { cn } from "@kumi/utils"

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
        "flex w-fit max-w-full items-center gap-1 overflow-x-auto overscroll-contain rounded-xl bg-card p-1.5 shadow-[var(--shadow-card)]",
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
