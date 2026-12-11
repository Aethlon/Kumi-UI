import * as React from "react"
import { BrainIcon as Brain } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  embeddingViewVariants,
  type EmbeddingViewVariantProps,
} from "./embedding-view.variants"
import type {
  EmbeddingPoint,
  EmbeddingTone,
  EmbeddingViewProps,
} from "./embedding-view.types"

const TONE_FILL: Record<EmbeddingTone, string> = {
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  violet: "var(--rx-violet)",
  cyan: "var(--rx-cyan)",
  orange: "var(--rx-orange)",
  brand: "var(--brand)",
}

const TONE_BADGE: Record<EmbeddingTone, string> = {
  sky: "bg-rx-sky/10 text-rx-sky",
  emerald: "bg-rx-emerald/10 text-rx-emerald",
  amber: "bg-rx-amber/10 text-rx-amber",
  rose: "bg-rx-rose/10 text-rx-rose",
  violet: "bg-rx-violet/10 text-rx-violet",
  cyan: "bg-rx-cyan/10 text-rx-cyan",
  orange: "bg-rx-orange/10 text-rx-orange",
  brand: "bg-brand/10 text-brand",
}

function formatCoord(value: number) {
  const clamped = Math.min(1, Math.max(-1, value))
  return `${clamped >= 0 ? "+" : "−"}${Math.abs(clamped).toFixed(2)}`
}

function toSvgX(x: number) {
  return ((Math.min(1, Math.max(-1, x)) + 1) / 2) * 100
}

function toSvgY(y: number) {
  return (1 - (Math.min(1, Math.max(-1, y)) + 1) / 2) * 64
}

function EmbeddingView({
  className,
  variant,
  size,
  points,
  heading = "Embedding space",
  xLabel = "Dimension 1",
  yLabel = "Dimension 2",
  selectedId,
  defaultSelectedId,
  onSelectPoint,
  ...props
}: EmbeddingViewProps & EmbeddingViewVariantProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<
    string | undefined
  >(defaultSelectedId)
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)

  const currentSelectedId = selectedId ?? internalSelectedId
  const activeId = hoveredId ?? currentSelectedId
  const activePoint = points.find((point) => point.id === activeId)

  /* Points fade in once on mount, staggered within the 300ms chart budget;
     delays clear afterwards so hover dimming stays immediate. */
  const [enterPhase, setEnterPhase] = React.useState(0)
  React.useEffect(() => {
    const start = window.setTimeout(() => setEnterPhase(1), 0)
    const clear = window.setTimeout(() => setEnterPhase(2), 600)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(clear)
    }
  }, [])

  const clusters = React.useMemo(() => {
    const seen = new Map<string, EmbeddingTone>()
    for (const point of points) {
      if (point.cluster && !seen.has(point.cluster)) {
        seen.set(point.cluster, point.tone ?? "sky")
      }
    }
    return [...seen.entries()].map(([name, tone]) => ({ name, tone }))
  }, [points])

  function handleSelect(point: EmbeddingPoint) {
    if (selectedId === undefined) setInternalSelectedId(point.id)
    onSelectPoint?.(point)
  }

  return (
    <div
      data-slot="embedding-view"
      className={cn(embeddingViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-rx-cyan"
        >
          <Brain size={16} weight="light" />
        </span>
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
          {heading}
        </h3>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums"
          aria-label={`${points.length} points`}
        >
          {points.length} points
        </Badge>
      </div>

      <p className="mt-3 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
        {yLabel}
      </p>
      <div className="mt-1 overflow-hidden rounded-lg border border-border/35 bg-muted/30">
        <svg
          viewBox="0 0 100 64"
          role="group"
          aria-label={`${heading} scatter plot`}
          className="block h-56 w-full"
        >
          {[25, 50, 75].map((at) => (
            <React.Fragment key={at}>
              <line
                x1={at}
                y1={0}
                x2={at}
                y2={64}
                stroke="currentColor"
                strokeWidth={0.25}
                className="text-border"
                aria-hidden
              />
              <line
                x1={0}
                y1={(at / 100) * 64}
                x2={100}
                y2={(at / 100) * 64}
                stroke="currentColor"
                strokeWidth={0.25}
                className="text-border"
                aria-hidden
              />
            </React.Fragment>
          ))}
          {points.map((point, pointIndex) => {
            const tone = point.tone ?? "sky"
            const cx = toSvgX(point.x)
            const cy = toSvgY(point.y)
            const selected = point.id === currentSelectedId
            const dimmed = activeId !== undefined && activeId !== null && point.id !== activeId
            return (
              <g
                key={point.id}
                opacity={enterPhase === 0 ? 0 : dimmed ? 0.3 : 0.92}
                className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  transitionDelay:
                    enterPhase === 1 ? `${Math.min(240, pointIndex * 30)}ms` : undefined,
                }}
              >
                {selected ? (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={3.4}
                    fill="none"
                    stroke={TONE_FILL[tone]}
                    strokeWidth={0.6}
                    aria-hidden
                    pointerEvents="none"
                  />
                ) : null}
                <circle
                  cx={cx}
                  cy={cy}
                  r={selected ? 2 : 1.5}
                  fill={TONE_FILL[tone]}
                  aria-hidden
                  pointerEvents="none"
                />
                {/* Generous invisible hit area so points stay tappable. */}
                <circle
                  data-slot="embedding-point"
                  data-point-id={point.id}
                  cx={cx}
                  cy={cy}
                  r={5.5}
                  fill="transparent"
                  pointerEvents="all"
                  tabIndex={0}
                  role="button"
                  aria-label={`${point.label} · x ${formatCoord(point.x)} · y ${formatCoord(point.y)}${point.cluster ? ` · ${point.cluster}` : ""}`}
                  className="cursor-pointer outline-none focus-visible:stroke-foreground"
                  onMouseEnter={() => setHoveredId(point.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(point.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleSelect(point)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      handleSelect(point)
                    }
                  }}
                />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="mt-1 flex items-center justify-between font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
        <span>−1</span>
        <span>{xLabel}</span>
        <span>+1</span>
      </div>

      <div
        data-slot="embedding-readout"
        aria-live="polite"
        className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border/35 bg-background px-3 py-2"
      >
        {activePoint ? (
          <>
            <span className="min-w-0 truncate text-sm font-normal text-foreground">
              {activePoint.label}
            </span>
            <span className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              x {formatCoord(activePoint.x)} · y {formatCoord(activePoint.y)}
            </span>
            {activePoint.cluster ? (
              <Badge
                variant="secondary"
                className={cn(
                  "font-dotmatrix text-[0.65rem]",
                  TONE_BADGE[activePoint.tone ?? "sky"],
                )}
              >
                {activePoint.cluster}
              </Badge>
            ) : null}
          </>
        ) : (
          <span className="text-sm font-normal text-muted-foreground">
            Tap, focus or select a point to inspect it.
          </span>
        )}
      </div>

      {clusters.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Clusters">
          {clusters.map((cluster) => (
            <span
              key={cluster.name}
              className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
            >
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full"
                style={{ background: TONE_FILL[cluster.tone] }}
              />
              {cluster.name}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { EmbeddingView }
