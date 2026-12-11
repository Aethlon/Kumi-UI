import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { lighthouseCardVariants, type LighthouseCardVariantProps } from "./lighthouse-card.variants"

export interface LighthouseScore {
  /** Category label, e.g. "Performance". */
  label: string
  /** Score from 0 to 100. Values are clamped for display. */
  score: number
}

export interface LighthouseCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Audited URL shown under the title. */
  url?: string
  /** Category scores to render as rows. */
  scores: LighthouseScore[]
}

function toneFor(score: number) {
  if (score >= 90) return "emerald" as const
  if (score >= 50) return "amber" as const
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

function clampScore(score: number) {
  return Math.min(100, Math.max(0, Math.round(score)))
}

function LighthouseCard({
  title = "Lighthouse audit",
  url,
  scores,
  variant,
  size,
  className,
  ...props
}: LighthouseCardProps & LighthouseCardVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const clamped = scores.map((entry) => ({ ...entry, score: clampScore(entry.score) }))
  const average =
    clamped.length > 0 ? Math.round(clamped.reduce((sum, entry) => sum + entry.score, 0) / clamped.length) : 0
  const averageTone = toneFor(average)

  return (
    <div data-slot="lighthouse-card" className={cn(lighthouseCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-normal text-foreground">
            <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <span className="truncate">{title}</span>
          </p>
          {url ? <p className="mt-0.5 truncate font-dotmatrix text-xs text-muted-foreground">{url}</p> : null}
        </div>
        <p className={cn("shrink-0 font-dotmatrix text-lg leading-none tabular-nums", TONE_TEXT[averageTone])} aria-label={`Average score ${average} out of 100`}>
          <span key={average} className="s02-pop-in inline-block motion-reduce:animate-none">
            {average}
          </span>
          <span className="text-xs text-muted-foreground"> /100</span>
        </p>
      </div>

      {clamped.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {clamped.map((entry, index) => {
            const tone = toneFor(entry.score)
            return (
              <li key={entry.label} className="flex flex-col gap-1.5">
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate text-xs font-normal text-muted-foreground">{entry.label}</span>
                  <span
                    key={entry.score}
                    className={cn(
                      "s02-pop-in inline-block font-dotmatrix text-xs tabular-nums motion-reduce:animate-none",
                      TONE_TEXT[tone],
                    )}
                  >
                    {entry.score}
                  </span>
                </span>
                <ProgressPrimitive.Root
                  role="meter"
                  value={mounted ? entry.score : 0}
                  min={0}
                  max={100}
                  aria-label={entry.label}
                  aria-valuetext={`${entry.label} scored ${entry.score} out of 100`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      style={{ transitionDelay: `${Math.min(index * 50, 250)}ms` }}
                      className={cn(TONE_FILL[tone], "motion-reduce:transition-none [&>span]:hidden")}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No audit scores yet. Run Lighthouse to populate this card.</p>
      )}
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">AVG {average} · {clamped.length} CATEGOR{clamped.length === 1 ? "Y" : "IES"}</p>
    </div>
  )
}

export { LighthouseCard }
