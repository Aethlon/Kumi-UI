import { cn } from "@kumi/utils"

import { Skeleton } from "../skeleton/skeleton"
import { dashboardSkeletonVariants, type DashboardSkeletonVariantProps } from "./dashboard-skeleton.variants"
import type { DashboardSkeletonProps } from "./dashboard-skeleton.types"

/* Deterministic bar/chunk patterns so the skeleton is stable between renders. */
const BAR_HEIGHTS = [38, 52, 44, 66, 58, 74, 62, 84, 70, 92, 64, 78, 56, 88, 72, 60, 82, 68, 76, 90]
const STEP_HEIGHTS = [30, 30, 44, 44, 36, 36, 58, 58, 48, 48, 70, 70, 52, 52, 64, 64, 42, 42, 56, 56]

function ChartBars({ pattern, className }: { pattern: number[]; className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-end gap-[3px]", className)}>
      {pattern.map((height, index) => (
        <Skeleton
          key={index}
          className="flex-1 rounded-t-[2px]"
          style={{ height: `${height}%`, animationDelay: `${Math.min(index * 40, 400)}ms` }}
        />
      ))}
    </div>
  )
}

function DashboardSkeleton({
  stats = 4,
  charts = 2,
  sidebar = true,
  navItems = 6,
  ariaLabel = "Loading dashboard",
  className,
  variant,
  size,
  ...props
}: DashboardSkeletonProps & DashboardSkeletonVariantProps) {
  const statCount = Math.max(0, Math.floor(stats))
  const chartCount = Math.max(0, Math.floor(charts))
  const rowCount = Math.max(0, Math.floor(navItems))

  return (
    <div
      data-slot="dashboard-skeleton"
      role="status"
      aria-busy="true"
      aria-label={ariaLabel}
      className={cn(dashboardSkeletonVariants({ variant, size }), className)}
      {...props}
    >
      <span className="sr-only">{ariaLabel}</span>

      {sidebar ? (
        <aside
          aria-hidden
          className="hidden w-52 shrink-0 flex-col gap-4 rounded-2xl border border-border/35 bg-card p-4 lg:flex"
        >
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: rowCount }, (_, index) => (
              <div key={index} className="flex items-center gap-2.5 rounded-md px-1 py-1.5">
                <Skeleton className="size-4 shrink-0 rounded-[4px]" />
                <Skeleton className="h-3 flex-1" style={{ width: `${72 - index * 6}%`, maxWidth: "7rem" }} />
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-2.5 border-t border-border/25 pt-3">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-2.5 w-10" />
            </div>
          </div>
        </aside>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-lg lg:hidden" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-36 sm:w-44" />
              <Skeleton className="h-3 w-24 sm:w-32" />
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Skeleton className="hidden h-8 w-36 rounded-full sm:block" />
            <Skeleton className="size-8 rounded-full" />
          </div>
        </div>

        {statCount > 0 ? (
          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: statCount }, (_, index) => (
              <div
                key={index}
                className="flex flex-col gap-2.5 rounded-xl border border-border/35 bg-card p-4"
              >
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-3 w-28" />
                <ChartBars pattern={BAR_HEIGHTS.slice(index * 3, index * 3 + 12)} className="mt-1 h-8" />
              </div>
            ))}
          </div>
        ) : null}

        {chartCount > 0 ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {Array.from({ length: chartCount }, (_, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-xl border border-border/35 bg-card p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3 w-14" />
                </div>
                <Skeleton className="h-6 w-16" />
                {index % 2 === 0 ? (
                  <ChartBars pattern={BAR_HEIGHTS} className="h-24" />
                ) : (
                  <ChartBars pattern={STEP_HEIGHTS} className="h-24" />
                )}
                <div className="flex items-center justify-between">
                  <Skeleton className="h-2.5 w-12" />
                  <Skeleton className="h-2.5 w-8" />
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { DashboardSkeleton }
