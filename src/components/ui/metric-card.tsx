import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { ChevronDownIcon, ChevronUpIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function MetricCard({
  className,
  label,
  value,
  delta,
  trend = "flat",
  live = false,
  children,
}: {
  className?: string
  label: string
  value: string
  delta?: string
  trend?: "up" | "down" | "flat"
  live?: boolean
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="metric-card"
      className={cn(
        "flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">{label}</p>
        {live ? (
          <Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>
        ) : delta ? (
          <Badge
            variant="secondary"
            className="gap-1 font-dotmatrix [&_svg]:size-3"
          >
            {trend === "up" ? <ChevronUpIcon /> : trend === "down" ? <ChevronDownIcon /> : null}
            {delta}
          </Badge>
        ) : null}
      </div>
      <p className="font-dotmatrix text-3xl text-foreground">{value}</p>
      {children}
    </div>
  )
}

export { MetricCard }
