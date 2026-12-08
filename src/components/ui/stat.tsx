import type { ReactNode } from "react"

import { ChevronDownIcon, ChevronUpIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

/* Stat — live flag adds a brand pulse; trend stays monochrome (never red/green). */

interface StatProps {
  label: string
  value: ReactNode
  delta?: string
  trend?: "up" | "down" | "flat"
  live?: boolean
}

function Stat({
  label,
  value,
  delta,
  trend = "flat",
  live = false,
}: StatProps) {
  return (
    <div className="transition-transform duration-200 ease-[var(--ease-snappy)] hover:-translate-y-px">
      <p className="text-micro">{label}</p>
      <div className="mt-2 flex items-center gap-2.5">
        {live ? (
          <span
            className="size-1.5 shrink-0 rounded-full bg-brand s02-breathe"
            aria-hidden
          />
        ) : null}
        <span className="font-dotmatrix text-2xl text-foreground">
          {value}
        </span>
        {delta ? (
          <span
            className={cn(
              "flex items-center gap-0.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground",
              trend === "up" && "text-foreground",
              trend === "down" && "text-muted-foreground",
              trend === "flat" && "text-muted-foreground",
            )}
          >
            {trend === "up" ? <ChevronUpIcon className="size-3" /> : null}
            {trend === "down" ? <ChevronDownIcon className="size-3" /> : null}
            {delta}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { Stat }
