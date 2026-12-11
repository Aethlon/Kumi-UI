import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export type SunburstTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"
  | "neutral"

export interface SunburstNode {
  id: string
  label: string
  value: number
  tone?: SunburstTone
  children?: SunburstNode[]
}

const sunburstDiagramVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SunburstDiagramVariantProps = VariantProps<
  typeof sunburstDiagramVariants
>

const toneStroke: Record<SunburstTone, string> = {
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  violet: "var(--rx-violet)",
  cyan: "var(--rx-cyan)",
  orange: "var(--rx-orange)",
  brand: "var(--brand)",
  neutral: "var(--muted-foreground)",
}

const toneDot: Record<SunburstTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  brand: "bg-brand",
  neutral: "bg-muted-foreground",
}

const CYCLE: SunburstTone[] = [
  "sky",
  "emerald",
  "violet",
  "amber",
  "rose",
  "cyan",
  "orange",
]

interface Segment {
  id: string
  label: string
  value: number
  tone: SunburstTone
  depth: number
  start: number
  end: number
  parentId?: string
}

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  start: number,
  end: number,
) {
  const large = end - start > 180 ? 1 : 0
  const p1 = polar(cx, cy, outer, start)
  const p2 = polar(cx, cy, outer, end)
  const p3 = polar(cx, cy, inner, end)
  const p4 = polar(cx, cy, inner, start)
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outer} ${outer} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${inner} ${inner} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ")
}

function nodeValue(node: SunburstNode): number {
  if (node.children?.length) {
    return node.children.reduce((sum, child) => sum + nodeValue(child), 0)
  }
  return Math.max(0, node.value)
}

export interface SunburstDiagramProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  /** Root node; its children form the inner ring, grandchildren the outer. */
  root: SunburstNode
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string, node: SunburstNode) => void
  "aria-label"?: string
}

function SunburstDiagram({
  root,
  activeId: activeIdProp,
  defaultActiveId,
  onActiveChange,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: SunburstDiagramProps & SunburstDiagramVariantProps) {
  const [internalId, setInternalId] = React.useState(defaultActiveId ?? "")
  const activeId = activeIdProp ?? internalId
  /* Segments fade in once on mount (stagger capped at 240ms); cleared after
     the entrance so dimming on activate stays immediate. */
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

  const segments = React.useMemo<Segment[]>(() => {
    const total = nodeValue(root)
    if (!root.children?.length || total <= 0) return []
    const out: Segment[] = []
    const gap = 0.6
    const walk = (
      children: SunburstNode[],
      depth: number,
      start: number,
      span: number,
      parentValue: number,
      parentId?: string,
      parentTone?: SunburstTone,
    ) => {
      let cursor = start
      children.forEach((child, index) => {
        const value = nodeValue(child)
        const sweep = parentValue > 0 ? span * (value / parentValue) : 0
        const tone =
          child.tone ?? parentTone ?? CYCLE[index % CYCLE.length]
        const segStart = cursor + (sweep > gap * 2 ? gap / 2 : 0)
        const segEnd = cursor + sweep - (sweep > gap * 2 ? gap / 2 : 0)
        out.push({
          id: child.id,
          label: child.label,
          value,
          tone,
          depth,
          start: segStart,
          end: Math.max(segStart, segEnd),
          parentId,
        })
        if (child.children?.length) {
          walk(
            child.children,
            depth + 1,
            segStart,
            segEnd - segStart,
            value,
            child.id,
            tone,
          )
        }
        cursor += sweep
      })
    }
    walk(root.children, 0, 0, 360, total)
    return out
  }, [root])

  const total = nodeValue(root)
  const active =
    segments.find((segment) => segment.id === activeId) ?? null
  const isDimmed = (segment: Segment) =>
    active !== null &&
    segment.id !== active.id &&
    segment.parentId !== active.id &&
    active.parentId !== segment.id

  const activate = (segment: Segment) => {
    if (activeIdProp === undefined) setInternalId(segment.id)
    const find = (node: SunburstNode): SunburstNode | null => {
      if (node.id === segment.id) return node
      for (const child of node.children ?? []) {
        const hit = find(child)
        if (hit) return hit
      }
      return null
    }
    const hit = find(root)
    if (hit) onActiveChange?.(segment.id, hit)
  }

  if (!root || !root.label || segments.length === 0) {
    return (
      <div
        data-slot="sunburst-diagram"
        className={cn(
          sunburstDiagramVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No sunburst data.
      </div>
    )
  }

  const cx = 100
  const cy = 100
  const rings = [
    { inner: 34, outer: 62 },
    { inner: 64, outer: 94 },
  ]
  const topSegments = (root.children ?? []).map((child) => ({
    id: child.id,
    label: child.label,
    value: nodeValue(child),
  }))

  return (
    <div
      data-slot="sunburst-diagram"
      className={cn(
        sunburstDiagramVariants({ variant, size }),
        "flex flex-col items-center gap-4 sm:flex-row sm:items-start",
        className,
      )}
      {...props}
    >
      <div className="w-full max-w-72 shrink-0">
        <svg
          role="img"
          aria-label={
            ariaLabel ??
            `${root.label} sunburst: ${topSegments
              .map((s) => `${s.label} ${total ? Math.round((s.value / total) * 100) : 0}%`)
              .join(", ")}`
          }
          viewBox="0 0 200 200"
          className="h-auto w-full"
        >
          {segments.map((segment, segmentIndex) => {
            const ring = rings[Math.min(segment.depth, rings.length - 1)]
            const pct = total ? Math.round((segment.value / total) * 100) : 0
            return (
              <path
                key={segment.id}
                d={arcPath(cx, cy, ring.inner, ring.outer, segment.start, segment.end)}
                fill={toneStroke[segment.tone]}
                fillOpacity={segment.depth === 0 ? 0.85 : 0.55}
                stroke="var(--background)"
                strokeWidth={1}
                role="button"
                tabIndex={0}
                aria-label={`${segment.label}, ${segment.value.toLocaleString()}, ${pct}%`}
                data-segment={segment.id}
                data-active={segment.id === active?.id || undefined}
                style={{
                  opacity: entered ? undefined : 0,
                  transitionDelay:
                    entered && !settled ? `${Math.min(segmentIndex * 30, 240)}ms` : undefined,
                }}
                className={cn(
                  "cursor-pointer transition-[opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1 motion-reduce:transition-none",
                  isDimmed(segment) ? "opacity-30" : "opacity-100 hover:opacity-80",
                )}
                onMouseEnter={() => activate(segment)}
                onClick={() => activate(segment)}
                onFocus={() => activate(segment)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    activate(segment)
                  }
                }}
              />
            )
          })}
          <circle cx={cx} cy={cy} r={32} fill="var(--card)" stroke="var(--border)" strokeWidth={0.5} />
          <text
            x={cx}
            y={cy - 2}
            textAnchor="middle"
            className="fill-foreground font-dotmatrix text-xs tabular-nums"
          >
            {active ? active.value.toLocaleString() : total.toLocaleString()}
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            className="fill-muted-foreground text-xs font-normal"
          >
            {active ? active.label : root.label}
          </text>
        </svg>
      </div>

      <ul aria-label="Segments" className="flex w-full min-w-0 flex-col gap-1">
        {segments
          .filter((segment) => segment.depth === 0)
          .map((segment) => {
            const pct = total ? Math.round((segment.value / total) * 100) : 0
            const selected = segment.id === active?.id
            return (
              <li key={segment.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => activate(segment)}
                  onMouseEnter={() => activate(segment)}
                  onFocus={() => activate(segment)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-normal transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] motion-reduce:transition-none",
                    selected
                      ? "bg-accent text-foreground"
                      : "text-foreground hover:bg-accent/60",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("size-2.5 shrink-0 rounded-sm", toneDot[segment.tone])}
                  />
                  <span className="truncate">{segment.label}</span>
                  <span className="ml-auto shrink-0 font-dotmatrix text-xs font-normal text-muted-foreground tabular-nums">
                    {segment.value.toLocaleString()} · {pct}%
                  </span>
                </button>
              </li>
            )
          })}
      </ul>
    </div>
  )
}

export { SunburstDiagram, sunburstDiagramVariants }
