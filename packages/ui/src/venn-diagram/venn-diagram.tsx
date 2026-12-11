import { useState } from "react"

import { cn } from "@kumi/utils"

import { vennDiagramVariants, type VennDiagramVariantProps } from "./venn-diagram.variants"
import type { VennDiagramProps, VennSet } from "./venn-diagram.types"

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--brand)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
] as const

function colorAt(set: VennSet, index: number) {
  return set.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

const W = 320
const H = 222

interface CircleLayout {
  set: VennSet
  cx: number
  cy: number
  r: number
}

interface RegionLabel {
  text: string
  x: number
  y: number
}

function VennDiagram({
  sets: inputSets,
  overlap,
  allOverlap,
  title,
  ariaLabel,
  highlightedIndex: highlightedProp,
  defaultHighlightedIndex = null,
  onHighlightedChange,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  variant,
  size,
  className,
  children,
  ...props
}: VennDiagramProps & VennDiagramVariantProps) {
  const [internalHighlighted, setInternalHighlighted] = useState<number | null>(defaultHighlightedIndex)

  const sets = inputSets.slice(0, 3)
  const maxValue = Math.max(1, ...sets.map((set) => Math.max(0, set.value)))
  const smallest = Math.min(...sets.map((set) => Math.max(0, set.value)), maxValue)
  const pairOverlap = Math.max(0, overlap ?? smallest * 0.3)
  const tripleOverlap = Math.max(0, allOverlap ?? pairOverlap * 0.35)

  const radiusFor = (value: number, min: number, span: number) =>
    min + span * Math.sqrt(Math.max(0, value) / maxValue)

  const circles: CircleLayout[] =
    sets.length <= 1
      ? sets.map((set) => ({ set, cx: 160, cy: 111, r: radiusFor(set.value, 36, 28) }))
      : sets.length === 2
        ? sets.map((set, index) => ({
            set,
            cx: index === 0 ? 122 : 198,
            cy: 111,
            r: radiusFor(set.value, 30, 34),
          }))
        : sets.map((set, index) => {
            const centers = [
              { cx: 160, cy: 82 },
              { cx: 120, cy: 142 },
              { cx: 200, cy: 142 },
            ]
            return { set, ...centers[index], r: radiusFor(set.value, 28, 30) }
          })

  const clampCount = (value: number) => Math.max(0, value)
  const regions: RegionLabel[] = []
  const regionDescriptions: string[] = []

  if (circles.length === 2) {
    const [a, b] = circles
    const onlyA = clampCount(a.set.value - pairOverlap)
    const onlyB = clampCount(b.set.value - pairOverlap)
    regions.push(
      { text: formatValue(onlyA), x: a.cx - a.r * 0.45, y: a.cy },
      { text: formatValue(onlyB), x: b.cx + b.r * 0.45, y: b.cy },
      { text: formatValue(pairOverlap), x: (a.cx + b.cx) / 2, y: (a.cy + b.cy) / 2 },
    )
    regionDescriptions.push(
      `Only ${a.set.label}: ${formatValue(onlyA)}`,
      `Only ${b.set.label}: ${formatValue(onlyB)}`,
      `Both: ${formatValue(pairOverlap)}`,
    )
  } else if (circles.length === 3) {
    const [a, b, c] = circles
    const onlyA = clampCount(a.set.value - pairOverlap * 2 + tripleOverlap)
    const onlyB = clampCount(b.set.value - pairOverlap * 2 + tripleOverlap)
    const onlyC = clampCount(c.set.value - pairOverlap * 2 + tripleOverlap)
    const pairOnly = clampCount(pairOverlap - tripleOverlap)
    regions.push(
      { text: formatValue(onlyA), x: a.cx, y: a.cy - a.r * 0.42 },
      { text: formatValue(onlyB), x: b.cx - b.r * 0.3, y: b.cy + b.r * 0.35 },
      { text: formatValue(onlyC), x: c.cx + c.r * 0.3, y: c.cy + c.r * 0.35 },
      { text: formatValue(pairOnly), x: (a.cx + b.cx) / 2 - 6, y: (a.cy + b.cy) / 2 - 4 },
      { text: formatValue(pairOnly), x: (a.cx + c.cx) / 2 + 6, y: (a.cy + c.cy) / 2 - 4 },
      { text: formatValue(pairOnly), x: (b.cx + c.cx) / 2, y: (b.cy + c.cy) / 2 + 8 },
      {
        text: formatValue(tripleOverlap),
        x: (a.cx + b.cx + c.cx) / 3,
        y: (a.cy + b.cy + c.cy) / 3,
      },
    )
    regionDescriptions.push(
      `Only ${a.set.label}: ${formatValue(onlyA)}`,
      `Only ${b.set.label}: ${formatValue(onlyB)}`,
      `Only ${c.set.label}: ${formatValue(onlyC)}`,
      `${a.set.label} and ${b.set.label} only: ${formatValue(pairOnly)}`,
      `${a.set.label} and ${c.set.label} only: ${formatValue(pairOnly)}`,
      `${b.set.label} and ${c.set.label} only: ${formatValue(pairOnly)}`,
      `All three: ${formatValue(tripleOverlap)}`,
    )
  } else if (circles.length === 1) {
    const [only] = circles
    regions.push({ text: formatValue(only.set.value), x: only.cx, y: only.cy })
    regionDescriptions.push(`${only.set.label}: ${formatValue(only.set.value)}`)
  }

  const uncontrolledHighlighted =
    internalHighlighted !== null && internalHighlighted >= 0 && internalHighlighted < sets.length
      ? internalHighlighted
      : null
  const controlledHighlighted =
    highlightedProp !== undefined && highlightedProp !== null && highlightedProp >= 0 && highlightedProp < sets.length
      ? highlightedProp
      : null
  const highlighted = highlightedProp !== undefined ? controlledHighlighted : uncontrolledHighlighted
  const active = highlighted !== null ? sets[highlighted] : undefined
  const readout = active
    ? `${active.label} · ${formatValue(active.value)}`
    : `${sets.length} SETS`
  const label = ariaLabel ?? (title ? `${title} Venn diagram. ${readout}` : `Venn diagram. ${readout}`)

  const setActive = (index: number | null) => {
    if (highlightedProp === undefined) setInternalHighlighted(index)
    onHighlightedChange?.(index)
  }

  return (
    <div
      data-slot="venn-diagram"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(vennDiagramVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p
            key={readout}
            className="shrink-0 font-dotmatrix text-xs text-muted-foreground motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {readout}
          </p>
        </div>
      ) : null}
      {children}
      {sets.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            data-slot="venn-diagram-svg"
          >
            {circles.map((circle, index) => {
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              const labelY =
                circles.length === 3 && index > 0
                  ? circle.cy + circle.r + 14
                  : circle.cy - circle.r - 10
              return (
                <g
                  key={`${circle.set.label}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${circle.set.label}: ${formatValue(circle.set.value)}`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setActive(highlighted === index ? null : index)
                    }
                  }}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  opacity={dimmed ? 0.55 : 1}
                >
                  <circle
                    cx={circle.cx}
                    cy={circle.cy}
                    r={circle.r}
                    fill={colorAt(circle.set, index)}
                    fillOpacity={isActive ? 0.5 : 0.32}
                    stroke={colorAt(circle.set, index)}
                    strokeWidth={1.5}
                    style={{ animationDelay: `${index * 40}ms` }}
                    className="motion-safe:[animation:s02-item-in_220ms_var(--ease-snappy)_both] motion-safe:transition-[fill-opacity] motion-safe:duration-200 motion-safe:ease-[var(--ease-snappy)] motion-reduce:transition-none motion-reduce:animate-none"
                  />
                  <text
                    x={circle.cx}
                    y={Math.max(12, Math.min(H - 6, labelY))}
                    textAnchor="middle"
                    fontSize={9}
                    className={cn(
                      "font-dotmatrix",
                      isActive ? "fill-foreground" : "fill-muted-foreground",
                    )}
                  >
                    {truncate(circle.set.label, 14)}
                  </text>
                </g>
              )
            })}
            {regions.map((region, index) => (
              <text
                key={index}
                x={region.x}
                y={region.y + 3}
                textAnchor="middle"
                fontSize={9.5}
                className="pointer-events-none fill-foreground font-dotmatrix"
              >
                {region.text}
              </text>
            ))}
          </svg>
          <ul className="sr-only">
            {sets.map((set, index) => (
              <li key={`${set.label}-${index}`}>
                {set.label}: {formatValue(set.value)}
              </li>
            ))}
            {regionDescriptions.map((description) => (
              <li key={description}>{description}</li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Venn diagram legend">
              {sets.map((set, index) => (
                <button
                  key={`${set.label}-${index}`}
                  type="button"
                  data-highlighted={highlighted === index || undefined}
                  aria-pressed={highlighted === index}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className={cn(
                    "inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                    highlighted === index
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: colorAt(set, index) }}
                  />
                  <span className="truncate">{truncate(set.label, 18)}</span>
                  <span className="font-dotmatrix">{formatValue(set.value)}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { VennDiagram }
