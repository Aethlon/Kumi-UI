import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { ChartBarIcon as ChartBar } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { coverageCardVariants, type CoverageCardVariantProps } from "./coverage-card.variants"

export interface CoverageFile {
  /** File path label shown in the row. */
  name: string
  /** Coverage percent, 0 to 100 (clamped for display). */
  percent: number
  /** Covered line count, when known. */
  coveredLines?: number
  /** Total line count, when known. */
  totalLines?: number
}

export interface CoverageCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Overall coverage percent. Derived from `files` when omitted. */
  percent?: number
  /** Overall covered lines, shown in the header when provided. */
  coveredLines?: number
  /** Overall total lines, shown in the header when provided. */
  totalLines?: number
  /** Per-file coverage rows. */
  files?: CoverageFile[]
  /** Percent at or above which a file reads as healthy. Defaults to 80. */
  threshold?: number
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function toneFor(percent: number, threshold: number) {
  if (percent >= threshold) return "emerald" as const
  if (percent >= threshold - 20) return "amber" as const
  return "rose" as const
}

const TONE_FILL = {
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
} as const

const TONE_TEXT = {
  emerald: "text-rx-emerald",
  amber: "text-rx-amber",
  rose: "text-rx-rose",
} as const

function CoverageCard({
  title = "Test coverage",
  percent: rawPercent,
  coveredLines,
  totalLines,
  files = [],
  threshold = 80,
  variant,
  size,
  className,
  ...props
}: CoverageCardProps & CoverageCardVariantProps) {
  const safeThreshold = Math.min(100, Math.max(0, threshold))
  const derived =
    rawPercent ??
    (coveredLines !== undefined && totalLines !== undefined && totalLines > 0
      ? (coveredLines / totalLines) * 100
      : files.length > 0
        ? files.reduce((sum, file) => sum + clampPercent(file.percent), 0) / files.length
        : 0)
  const percent = clampPercent(derived)
  const tone = toneFor(percent, safeThreshold)
  const fmt = (value: number) => Math.max(0, Math.round(value)).toLocaleString("en-US")

  return (
    <div data-slot="coverage-card" data-tone={tone} data-percent={percent} className={cn(coverageCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className={cn("shrink-0 font-dotmatrix text-lg leading-none tabular-nums transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", TONE_TEXT[tone])}><span key={percent} className="s02-overlay-in inline-block">{percent}%</span></p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={percent}
        min={0}
        max={100}
        aria-label={title}
        aria-valuetext={`${title} is ${percent} percent covered (threshold ${safeThreshold} percent)`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator className={cn(TONE_FILL[tone], "motion-reduce:transition-none [&>span]:hidden")} />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      {coveredLines !== undefined && totalLines !== undefined ? (
        <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {fmt(coveredLines)} / {fmt(totalLines)} LINES COVERED
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-2.5">
          {files.map((file) => {
            const filePercent = clampPercent(file.percent)
            const fileTone = toneFor(filePercent, safeThreshold)
            return (
              <li key={file.name} className="flex flex-col gap-1">
                <span className="flex min-w-0 items-center justify-between gap-3">
                  <span className="truncate font-dotmatrix text-xs text-muted-foreground">{file.name}</span>
                  <span className={cn("shrink-0 font-dotmatrix text-xs tabular-nums transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", TONE_TEXT[fileTone])}>{filePercent}%</span>
                </span>
                <ProgressPrimitive.Root
                  role="meter"
                  value={filePercent}
                  min={0}
                  max={100}
                  aria-label={`${file.name} coverage`}
                  aria-valuetext={`${file.name} is ${filePercent} percent covered`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator className={cn(TONE_FILL[fileTone], "motion-reduce:transition-none [&>span]:hidden")} />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No per-file coverage yet.</p>
      )}
    </div>
  )
}

export { CoverageCard }
