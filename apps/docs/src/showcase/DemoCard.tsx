import type { ReactNode } from "react"

import { cn } from "@kumi/utils"

interface DemoCardProps {
  label: string
  className?: string
  children: ReactNode
}

function DemoCard({ label, className, children }: DemoCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] sm:p-8",
        className,
      )}
    >
      <p className="text-micro mb-6">{label}</p>
      <div>{children}</div>
    </div>
  )
}

export { DemoCard }
