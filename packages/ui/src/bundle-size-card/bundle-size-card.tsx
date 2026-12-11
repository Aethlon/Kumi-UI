import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { PackageIcon as Package } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { bundleSizeCardVariants, type BundleSizeCardVariantProps } from "./bundle-size-card.variants"

export interface BundleFileSize {
  /** File or chunk name. */
  name: string
  /** Raw size in KB. */
  sizeKb: number
  /** Gzipped size in KB, when known. */
  gzipKb?: number
}

export interface BundleSizeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Total bundle size in KB. */
  totalKb: number
  /** Gzipped total in KB, shown as a badge when provided. */
  gzipKb?: number
  /** Per-file breakdown rows; bars are scaled to the largest file. */
  files?: BundleFileSize[]
  /** Prefer gzipped sizes in the breakdown. Defaults to `true` when available. */
  preferGzip?: boolean
}

function fmtKb(value: number) {
  const safe = Math.max(0, value)
  return `${safe.toLocaleString("en-US", { maximumFractionDigits: 1 })} KB`
}

function BundleSizeCard({
  title = "Bundle size",
  totalKb,
  gzipKb,
  files = [],
  preferGzip = true,
  variant,
  size,
  className,
  ...props
}: BundleSizeCardProps & BundleSizeCardVariantProps) {
  const savings = gzipKb !== undefined && totalKb > 0 ? Math.round((1 - gzipKb / totalKb) * 100) : undefined
  const rows = files.map((file) => ({
    ...file,
    displayKb: preferGzip && file.gzipKb !== undefined ? file.gzipKb : file.sizeKb,
  }))
  const max = rows.reduce((peak, row) => Math.max(peak, row.displayKb), 0)

  return (
    <div data-slot="bundle-size-card" data-size-mode={preferGzip ? "gzip" : "raw"} className={cn(bundleSizeCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-normal text-foreground">
            <Package size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <span className="truncate">{title}</span>
          </p>
          <p className="mt-1 font-dotmatrix text-xl leading-none tabular-nums text-foreground">{fmtKb(totalKb)}</p>
        </div>
        {gzipKb !== undefined ? (
          <Badge variant="outline" className="shrink-0 font-dotmatrix tabular-nums">
            GZIP {fmtKb(gzipKb)}{savings !== undefined ? ` (−${savings}%)` : ""}
          </Badge>
        ) : null}
      </div>

      {rows.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-2.5">
          {rows.map((row, index) => {
            const percent = max > 0 ? Math.round((row.displayKb / max) * 100) : 0
            return (
              <li key={row.name} className="flex flex-col gap-1">
                <span className="flex min-w-0 items-center justify-between gap-3">
                  <span className="truncate font-dotmatrix text-xs text-muted-foreground">{row.name}</span>
                  <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-foreground">
                    {fmtKb(row.displayKb)}
                    {row.gzipKb !== undefined && preferGzip ? <span className="text-muted-foreground/70"> / {fmtKb(row.sizeKb)}</span> : null}
                  </span>
                </span>
                <ProgressPrimitive.Root
                  role="meter"
                  value={percent}
                  min={0}
                  max={100}
                  aria-label={`${row.name} is ${percent} percent of the largest file`}
                  aria-valuetext={`${row.name}: ${fmtKb(row.displayKb)}`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
                      className="bg-brand transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden"
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No per-file breakdown available.</p>
      )}
    </div>
  )
}

export { BundleSizeCard }
