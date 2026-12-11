import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { sankeyDiagramVariants, type SankeyDiagramVariantProps } from "./sankey-diagram.variants"
import type { SankeyDiagramProps, SankeyLink } from "./sankey-diagram.types"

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

function sourceColor(link: SankeyLink, sourceIndex: number) {
  return link.color ?? PALETTE[sourceIndex % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

const W = 320
const H = 210
const PAD_T = 14
const NODE_W = 10
const NODE_GAP = 12
const SOURCE_X = 88
const TARGET_X = 214

interface NodeLayout {
  label: string
  y: number
  height: number
  total: number
}

function SankeyDiagram({
  links,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  variant,
  size,
  className,
  children,
  ...props
}: SankeyDiagramProps & SankeyDiagramVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const sources: string[] = []
  const targets: string[] = []
  const outTotals = new Map<string, number>()
  const inTotals = new Map<string, number>()
  for (const link of links) {
    const value = Math.max(0, link.value)
    if (!outTotals.has(link.source)) sources.push(link.source)
    if (!inTotals.has(link.target)) targets.push(link.target)
    outTotals.set(link.source, (outTotals.get(link.source) ?? 0) + value)
    inTotals.set(link.target, (inTotals.get(link.target) ?? 0) + value)
  }

  const total = [...outTotals.values()].reduce((sum, value) => sum + value, 0)
  const maxNodes = Math.max(sources.length, targets.length, 1)
  const availHeight = H - PAD_T * 2 - (maxNodes - 1) * NODE_GAP
  const unit = total > 0 ? Math.max(0, availHeight) / total : 0

  function layout(labels: string[], totals: Map<string, number>): NodeLayout[] {
    let y = PAD_T
    return labels.map((label) => {
      const nodeTotal = totals.get(label) ?? 0
      const height = Math.max(3, nodeTotal * unit)
      const node: NodeLayout = { label, y, height, total: nodeTotal }
      y += height + NODE_GAP
      return node
    })
  }

  const sourceNodes = layout(sources, outTotals)
  const targetNodes = layout(targets, inTotals)
  const sourceIndexByLabel = new Map(sources.map((label, index) => [label, index]))

  const sourceCursor = new Map<string, number>()
  const targetCursor = new Map<string, number>()
  for (const node of sourceNodes) sourceCursor.set(node.label, node.y)
  for (const node of targetNodes) targetCursor.set(node.label, node.y)

  const bands = links.map((link) => {
    const value = Math.max(0, link.value)
    const height = value * unit
    const sy1 = sourceCursor.get(link.source) ?? PAD_T
    const ty1 = targetCursor.get(link.target) ?? PAD_T
    sourceCursor.set(link.source, sy1 + height)
    targetCursor.set(link.target, ty1 + height)
    const sy2 = sy1 + height
    const ty2 = ty1 + height
    const x1 = SOURCE_X + NODE_W
    const x2 = TARGET_X
    const midX = (x1 + x2) / 2
    const path = `M ${x1} ${sy1.toFixed(1)} C ${midX.toFixed(1)} ${sy1.toFixed(1)}, ${midX.toFixed(1)} ${ty1.toFixed(1)}, ${x2} ${ty1.toFixed(1)} L ${x2} ${ty2.toFixed(1)} C ${midX.toFixed(1)} ${ty2.toFixed(1)}, ${midX.toFixed(1)} ${sy2.toFixed(1)}, ${x1} ${sy2.toFixed(1)} Z`
    return { link, value, path }
  })

  const active = highlighted !== null ? links[highlighted] : undefined
  const readout = active
    ? `${active.source} → ${active.target} · ${formatValue(active.value)}`
    : `${links.length} FLOWS · TOTAL ${formatValue(total)}`
  const label = ariaLabel ?? (title ? `${title} Sankey diagram. ${readout}` : `Sankey diagram. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)
  const firstLinkForSource = (source: string) =>
    links.findIndex((link) => link.source === source)

  return (
    <div
      data-slot="sankey-diagram"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(sankeyDiagramVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{readout}</p>
        </div>
      ) : null}
      {children}
      {links.length === 0 || total === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className={cn(
              "h-auto w-full transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:opacity-100",
              mounted ? "opacity-100" : "opacity-0",
            )}
            data-slot="sankey-diagram-svg"
          >
            {bands.map((band, index) => {
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              const color = sourceColor(band.link, sourceIndexByLabel.get(band.link.source) ?? 0)
              return (
                <g
                  key={`${band.link.source}-${band.link.target}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${band.link.source} to ${band.link.target}: ${formatValue(band.link.value)}`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setActive(index)
                    }
                  }}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  opacity={dimmed ? 0.35 : 1}
                >
                  <path d={band.path} fill={color} fillOpacity={isActive ? 0.55 : 0.28} />
                </g>
              )
            })}
            {sourceNodes.map((node, index) => (
              <g key={`source-${node.label}`}>
                <rect
                  x={SOURCE_X}
                  y={node.y}
                  width={NODE_W}
                  height={node.height}
                  rx={2}
                  fill={PALETTE[index % PALETTE.length]}
                />
                <text
                  x={SOURCE_X - 8}
                  y={node.y + node.height / 2 + 3}
                  textAnchor="end"
                  fontSize={8.5}
                  className="fill-muted-foreground font-dotmatrix"
                >
                  {truncate(node.label, 12)}
                </text>
              </g>
            ))}
            {targetNodes.map((node, index) => {
              const firstLink = links.find((link) => link.target === node.label)
              const color = firstLink
                ? sourceColor(firstLink, sourceIndexByLabel.get(firstLink.source) ?? index)
                : PALETTE[index % PALETTE.length]
              return (
                <g key={`target-${node.label}`}>
                  <rect x={TARGET_X} y={node.y} width={NODE_W} height={node.height} rx={2} fill={color} />
                  <text
                    x={TARGET_X + NODE_W + 8}
                    y={node.y + node.height / 2 + 3}
                    fontSize={8.5}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {truncate(node.label, 12)}
                  </text>
                </g>
              )
            })}
          </svg>
          <ul className="sr-only">
            {bands.map((band, index) => (
              <li key={`${band.link.source}-${band.link.target}-${index}`}>
                {band.link.source} to {band.link.target}: {formatValue(band.link.value)}
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="s02-list-in flex flex-wrap items-center gap-1.5" aria-label="Sankey diagram legend">
              {sourceNodes.map((node, index) => {
                const linkIndex = firstLinkForSource(node.label)
                return (
                  <button
                    key={node.label}
                    type="button"
                    data-highlighted={
                      (highlighted !== null && links[highlighted]?.source === node.label) || undefined
                    }
                    aria-pressed={highlighted !== null && links[highlighted]?.source === node.label}
                    onMouseEnter={() => setActive(linkIndex >= 0 ? linkIndex : null)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(linkIndex >= 0 ? linkIndex : null)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(linkIndex >= 0 ? linkIndex : null)}
                    className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: PALETTE[index % PALETTE.length] }}
                    />
                    <span className="truncate">{truncate(node.label, 18)}</span>
                    <span className="font-dotmatrix">{formatValue(node.total)}</span>
                  </button>
                )
              })}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { SankeyDiagram }
