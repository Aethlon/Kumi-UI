import * as React from "react"

import { cn } from "@kumi/utils"

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-violet)",
  "var(--rx-cyan)",
  "var(--rx-lime)",
]

interface SunburstChild {
  label: string
  value: number
  color?: string
}

interface SunburstItem {
  label: string
  value: number
  color?: string
  children?: SunburstChild[]
}

const CENTER = 100
const GAP = 0.012 // ~2px of arc at these radii, in radians per edge

function polar(radius: number, angle: number) {
  return {
    x: CENTER + radius * Math.cos(angle),
    y: CENTER + radius * Math.sin(angle),
  }
}

function annulusPath(
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number,
): string {
  const sweep = endAngle - startAngle
  if (sweep <= 0) return ""
  if (sweep >= Math.PI * 2 - 0.001) {
    // Degenerate full ring: two semicircle arcs per edge.
    const outerTop = polar(rOuter, startAngle)
    const outerBottom = polar(rOuter, startAngle + Math.PI)
    const innerTop = polar(rInner, startAngle)
    const innerBottom = polar(rInner, startAngle + Math.PI)
    return [
      `M ${outerTop.x} ${outerTop.y}`,
      `A ${rOuter} ${rOuter} 0 1 1 ${outerBottom.x} ${outerBottom.y}`,
      `A ${rOuter} ${rOuter} 0 1 1 ${outerTop.x} ${outerTop.y}`,
      `L ${innerTop.x} ${innerTop.y}`,
      `A ${rInner} ${rInner} 0 1 0 ${innerBottom.x} ${innerBottom.y}`,
      `A ${rInner} ${rInner} 0 1 0 ${innerTop.x} ${innerTop.y}`,
      "Z",
    ].join(" ")
  }
  const shrink = Math.min(GAP, sweep / 4)
  const a0 = startAngle + shrink
  const a1 = endAngle - shrink
  const large = a1 - a0 > Math.PI ? 1 : 0
  const outerStart = polar(rOuter, a0)
  const outerEnd = polar(rOuter, a1)
  const innerEnd = polar(rInner, a1)
  const innerStart = polar(rInner, a0)
  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ")
}

function segmentOpacity(key: string, hovered: string | null) {
  if (hovered === null) return 1
  // A parent key ("outer:Chat") also matches its children
  // ("outer:Chat:Threads") and vice versa, so hovering either ring
  // keeps the whole branch lit.
  return key === hovered || key.startsWith(`${hovered}:`) || hovered.startsWith(`${key}:`)
    ? 1
    : 0.4
}

/*
 * SunburstChart — two-level concentric ring chart. `data` (or its
 * `nested` alias) is the outer ring of categories; each item's
 * `children` form the inner ring, scaled within the parent's slice.
 * Hovering a segment (or its legend row) dims the rest to 40%; the
 * native <title> carries the label, value and share. The center shows
 * the total in the mono data face.
 */
function SunburstChart({
  data,
  nested,
  title,
  className,
}: {
  data?: SunburstItem[]
  nested?: SunburstItem[]
  title?: string
  className?: string
}) {
  const [hovered, setHovered] = React.useState<string | null>(null)
  /* Segments fade in once on mount (stagger capped at 240ms); the delay is
     cleared after the entrance so hover dimming stays immediate. */
  const [reducedOnMount] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [entered, setEntered] = React.useState(reducedOnMount)
  const [settled, setSettled] = React.useState(reducedOnMount)
  React.useEffect(() => {
    if (entered) return
    const frame = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [entered])
  React.useEffect(() => {
    if (!entered || settled) return
    const timer = window.setTimeout(() => setSettled(true), 520)
    return () => window.clearTimeout(timer)
  }, [entered, settled])
  const source = nested ?? data ?? []
  const total = source.reduce((sum, item) => sum + Math.max(0, item.value), 0) || 1
  const hasChildren = source.some(
    (item) => item.children && item.children.length > 0,
  )

  const outerInner = hasChildren ? 68 : 40
  const outerOuter = 96
  const innerInner = 40
  const innerOuter = 66

  let angle = -Math.PI / 2
  const outerSegments = source.map((item, index) => {
    const value = Math.max(0, item.value)
    const sweep = (value / total) * Math.PI * 2
    const segment = {
      item,
      index,
      start: angle,
      end: angle + sweep,
      color: item.color ?? PALETTE[index % PALETTE.length],
      key: `outer:${item.label}`,
    }
    angle += sweep
    return segment
  })

  return (
    <div
      data-slot="sunburst-chart"
      data-highlighted={hovered ?? undefined}
      className={cn("flex w-full max-w-md flex-col items-center gap-4", className)}
      onMouseLeave={() => setHovered(null)}
    >
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label={title ?? `Sunburst chart, total ${total.toLocaleString("en-US")}`}
        className="w-full max-w-60"
      >
        {outerSegments.map((segment) => {
          const children = segment.item.children ?? []
          const childTotal =
            children.reduce((sum, child) => sum + Math.max(0, child.value), 0) || 1
          let childAngle = segment.start
          const childSegments = children
            .filter((child) => child.value > 0)
            .map((child, childIndex) => {
              const childSweep =
                ((segment.end - segment.start) * Math.max(0, child.value)) / childTotal
              const childSegment = {
                child,
                childIndex,
                start: childAngle,
                end: childAngle + childSweep,
              }
              childAngle += childSweep
              return childSegment
            })

          return (
            <React.Fragment key={segment.key}>
              {hasChildren ? (
                childSegments.map(({ child, childIndex, start, end }) => {
                  const key = `${segment.key}:${child.label}`
                  const share = Math.round((child.value / total) * 1000) / 10
                  return (
                    <path
                      key={key}
                      d={annulusPath(innerInner, innerOuter, start, end)}
                      fill={
                        child.color ??
                        `color-mix(in srgb, ${segment.color} ${78 - childIndex * 9}%, var(--card))`
                      }
                      fillRule="evenodd"
                      style={{
                        opacity: entered ? segmentOpacity(key, hovered) : 0,
                        transitionDelay:
                          entered && !settled
                            ? `${Math.min(segment.index * 40 + childIndex * 20, 240)}ms`
                            : undefined,
                      }}
                      className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                      onMouseEnter={() => setHovered(key)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <title>
                        {segment.item.label} / {child.label}:{" "}
                        {child.value.toLocaleString("en-US")} ({share}%)
                      </title>
                    </path>
                  )
                })
              ) : null}
              <path
                d={annulusPath(outerInner, outerOuter, segment.start, segment.end)}
                fill={segment.color}
                fillRule="evenodd"
                style={{
                  opacity: entered ? segmentOpacity(segment.key, hovered) : 0,
                  transitionDelay:
                    entered && !settled ? `${Math.min(segment.index * 40, 240)}ms` : undefined,
                }}
                className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                onMouseEnter={() => setHovered(segment.key)}
                onMouseLeave={() => setHovered(null)}
              >
                <title>
                  {segment.item.label}: {segment.item.value.toLocaleString("en-US")} (
                  {Math.round((segment.item.value / total) * 1000) / 10}%)
                </title>
              </path>
            </React.Fragment>
          )
        })}
        <text
          x={CENTER}
          y={CENTER - 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--foreground)"
          fontSize={17}
          style={{ fontFamily: "var(--font-dotmatrix)" }}
        >
          {total.toLocaleString("en-US")}
        </text>
        <text
          x={CENTER}
          y={CENTER + 14}
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--muted-foreground)"
          fontSize={8}
          letterSpacing={2}
          style={{ fontFamily: "var(--font-dotmatrix)" }}
        >
          TOTAL
        </text>
      </svg>

      {title ? (
        <p className="text-sm font-normal text-foreground">{title}</p>
      ) : null}

      <ul className="flex w-full flex-col gap-1" aria-label="Legend">
        {outerSegments.map((segment) => (
          <li key={segment.key}>
            <button
              type="button"
              aria-pressed={hovered === segment.key}
              data-highlighted={hovered === segment.key || undefined}
              onMouseEnter={() => setHovered(segment.key)}
              onFocus={() => setHovered(segment.key)}
              onMouseLeave={() => setHovered(null)}
              onBlur={() => setHovered(null)}
              className={cn(
                "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-[opacity,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none",
                segmentOpacity(segment.key, hovered) === 0.4 && "opacity-40",
              )}
            >
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-[4px]"
                style={{ backgroundColor: segment.color }}
              />
              <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                {segment.item.label}
              </span>
              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                {segment.item.value.toLocaleString("en-US")} ·{" "}
                {Math.round((segment.item.value / total) * 100)}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { SunburstChart }
export type { SunburstChild, SunburstItem }
