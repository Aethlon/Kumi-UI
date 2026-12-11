import * as React from "react"

import { cn } from "@kumi/utils"

interface TokenFlowNode {
  label: string
  value: number
  color?: string
}

interface TokenFlowModel {
  label: string
  /** Optional: derived as an equal share of the input total when omitted. */
  value?: number
  color?: string
}

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-amber)",
  "var(--rx-emerald)",
  "var(--rx-rose)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
]

const WIDTH = 640
const HEIGHT = 322
const STAGE_TOP = 38
const STAGE_HEIGHT = 242
const INPUT_X = 172
const MODEL_X = 322
const OUTCOME_X = 474
const BAR_WIDTH = 14

interface Segment {
  start: number
  end: number
  value: number
}

function layoutSegments(values: number[]): Segment[] {
  if (values.length === 0) return []
  const total = values.reduce((sum, value) => sum + Math.max(0, value), 0) || 1
  const gap = values.length > 1 ? 6 : 0
  const available = STAGE_HEIGHT - gap * (values.length - 1)
  let cursor = STAGE_TOP
  return values.map((raw) => {
    const value = Math.max(0, raw)
    const height = (value / total) * available
    const segment = { start: cursor, end: cursor + height, value }
    cursor += height + gap
    return segment
  })
}

function bandPath(
  x1: number,
  y1Top: number,
  y1Bottom: number,
  x2: number,
  y2Top: number,
  y2Bottom: number,
) {
  const midX = (x1 + x2) / 2
  return [
    `M ${x1} ${y1Top}`,
    `C ${midX} ${y1Top}, ${midX} ${y2Top}, ${x2} ${y2Top}`,
    `L ${x2} ${y2Bottom}`,
    `C ${midX} ${y2Bottom}, ${midX} ${y1Bottom}, ${x1} ${y1Bottom}`,
    "Z",
  ].join(" ")
}

function formatCompact(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

/*
 * TokenFlow — sankey-ish ribbon flow from inputs through models to
 * outcomes. Each stage is normalized to the same height, so ribbon
 * widths stay conserved across stages; node totals stay in raw tokens.
 * Hovering a band or node lights that path and dims the rest.
 */
function TokenFlow({
  inputs,
  models,
  outcomes,
  title = "Token flow",
  className,
}: {
  inputs: TokenFlowNode[]
  models: TokenFlowModel[]
  outcomes: TokenFlowNode[]
  title?: string
  className?: string
}) {
  const [hoveredBand, setHoveredBand] = React.useState<string | null>(null)
  const [hoveredNode, setHoveredNode] = React.useState<string | null>(null)

  const inputTotal = inputs.reduce(
    (sum, node) => sum + Math.max(0, node.value),
    0,
  )
  const resolvedModels = models.map((model) => ({
    ...model,
    value:
      model.value ??
      (models.length > 0 ? inputTotal / models.length : 0),
  }))
  const modelTotal = resolvedModels.reduce(
    (sum, node) => sum + Math.max(0, node.value),
    0,
  )
  const outcomeTotal = outcomes.reduce(
    (sum, node) => sum + Math.max(0, node.value),
    0,
  )

  const inputSegments = layoutSegments(inputs.map((node) => node.value))
  const modelSegments = layoutSegments(
    resolvedModels.map((node) => node.value),
  )
  const outcomeSegments = layoutSegments(
    outcomes.map((node) => node.value),
  )

  const inputColors = inputs.map(
    (node, index) => node.color ?? PALETTE[index % PALETTE.length],
  )
  const modelColors = resolvedModels.map(
    (node, index) => node.color ?? PALETTE[index % PALETTE.length],
  )
  const outcomeColors = outcomes.map(
    (node, index) => node.color ?? PALETTE[index % PALETTE.length],
  )

  interface Band {
    key: string
    d: string
    color: string
    fromNode: string
    toNode: string
    label: string
    value: number
  }

  const bands: Band[] = []

  const modelCursors = modelSegments.map((seg) => seg.start)
  inputs.forEach((input, inputIndex) => {
    const inSeg = inputSegments[inputIndex]
    if (!inSeg || modelTotal <= 0) return
    let cursorIn = inSeg.start
    resolvedModels.forEach((model, modelIndex) => {
      const modelSeg = modelSegments[modelIndex]
      if (!modelSeg) return
      const share = Math.max(0, model.value) / modelTotal
      const inHeight = (inSeg.end - inSeg.start) * share
      const inShare =
        inputTotal > 0 ? Math.max(0, input.value) / inputTotal : 0
      const modelHeight = (modelSeg.end - modelSeg.start) * inShare
      const key = `band-in-${inputIndex}-model-${modelIndex}`
      bands.push({
        key,
        d: bandPath(
          INPUT_X + BAR_WIDTH,
          cursorIn,
          cursorIn + inHeight,
          MODEL_X,
          modelCursors[modelIndex] ?? modelSeg.start,
          (modelCursors[modelIndex] ?? modelSeg.start) + modelHeight,
        ),
        color: inputColors[inputIndex] ?? "var(--brand)",
        fromNode: `input-${inputIndex}`,
        toNode: `model-${modelIndex}`,
        label: `${input.label} → ${model.label}`,
        value: Math.max(0, input.value) * share,
      })
      cursorIn += inHeight
      modelCursors[modelIndex] = (modelCursors[modelIndex] ?? 0) + modelHeight
    })
  })

  const outcomeRunning = new Map<number, number>()
  resolvedModels.forEach((model, modelIndex) => {
    const modelSeg = modelSegments[modelIndex]
    if (!modelSeg || outcomeTotal <= 0) return
    let cursorModel = modelSeg.start
    const running = outcomeRunning
    outcomes.forEach((outcome, outcomeIndex) => {
      const outcomeSeg = outcomeSegments[outcomeIndex]
      if (!outcomeSeg) return
      const share = Math.max(0, outcome.value) / outcomeTotal
      const modelHeight = (modelSeg.end - modelSeg.start) * share
      const outcomeShare =
        modelTotal > 0 ? Math.max(0, model.value) / modelTotal : 0
      const outcomeHeight = (outcomeSeg.end - outcomeSeg.start) * outcomeShare
      const base = running.get(outcomeIndex) ?? outcomeSeg.start
      const key = `band-model-${modelIndex}-out-${outcomeIndex}`
      bands.push({
        key,
        d: bandPath(
          MODEL_X + BAR_WIDTH,
          cursorModel,
          cursorModel + modelHeight,
          OUTCOME_X,
          base,
          base + outcomeHeight,
        ),
        color: modelColors[modelIndex] ?? "var(--brand)",
        fromNode: `model-${modelIndex}`,
        toNode: `outcome-${outcomeIndex}`,
        label: `${model.label} → ${outcome.label}`,
        value: Math.max(0, model.value) * share,
      })
      cursorModel += modelHeight
      running.set(outcomeIndex, base + outcomeHeight)
    })
  })

  function bandOpacity(band: Band) {
    if (hoveredBand) return band.key === hoveredBand ? 0.9 : 0.13
    if (hoveredNode) {
      return band.fromNode === hoveredNode || band.toNode === hoveredNode
        ? 0.85
        : 0.15
    }
    return 0.5
  }

  const isEmpty =
    inputs.length === 0 || models.length === 0 || outcomes.length === 0

  function nodeTexts(
    label: string,
    value: number,
    total: number,
    x: number,
    y: number,
    anchor: "start" | "middle" | "end",
  ) {
    const pct = total > 0 ? Math.round((value / total) * 100) : 0
    return (
      <>
        <text
          x={x}
          y={y - 2}
          textAnchor={anchor}
          fill="var(--foreground)"
          fontSize={12}
          style={{
            fontFamily: "var(--font-sans)",
            paintOrder: "stroke",
            stroke: "var(--card)",
            strokeWidth: 3,
          }}
        >
          {label}
        </text>
        <text
          x={x}
          y={y + 12}
          textAnchor={anchor}
          fill="var(--muted-foreground)"
          fontSize={10}
          style={{
            fontFamily: "var(--font-dotmatrix)",
            paintOrder: "stroke",
            stroke: "var(--card)",
            strokeWidth: 3,
          }}
        >
          {formatCompact(value)} · {pct}%
        </text>
      </>
    )
  }

  return (
    <div
      data-slot="token-flow"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p
          key={Math.max(inputTotal, modelTotal, outcomeTotal)}
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          {formatCompact(Math.max(inputTotal, modelTotal, outcomeTotal))} TOKENS
        </p>
      </div>

      {isEmpty ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No token flow yet.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={`${title}: ${formatCompact(inputTotal)} input tokens through ${resolvedModels.length} models to ${formatCompact(outcomeTotal)} outcome tokens`}
          className="h-auto w-full"
          onMouseLeave={() => {
            setHoveredBand(null)
            setHoveredNode(null)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoveredBand(null)
              setHoveredNode(null)
            }
          }}
        >
          <text
            x={INPUT_X + BAR_WIDTH / 2}
            y={20}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={9}
            letterSpacing={2}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            INPUTS
          </text>
          <text
            x={MODEL_X + BAR_WIDTH / 2}
            y={20}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={9}
            letterSpacing={2}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            MODELS
          </text>
          <text
            x={OUTCOME_X + BAR_WIDTH / 2}
            y={20}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={9}
            letterSpacing={2}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            OUTCOMES
          </text>

          {bands.map((band, bandIndex) => (
            <path
              key={band.key}
              d={band.d}
              fill={band.color}
              opacity={bandOpacity(band)}
              tabIndex={0}
              role="img"
              aria-label={`${band.label}: ${formatCompact(band.value)} tokens`}
              className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_backwards] motion-reduce:transition-none motion-reduce:animate-none"
              style={{ animationDelay: `${Math.min(bandIndex * 15, 180)}ms` }}
              onMouseEnter={() => setHoveredBand(band.key)}
              onMouseLeave={() => setHoveredBand(null)}
              onFocus={() => setHoveredBand(band.key)}
              onBlur={() => setHoveredBand(null)}
            >
              <title>
                {band.label}: {formatCompact(band.value)} tokens
              </title>
            </path>
          ))}

          {inputs.map((node, index) => {
            const seg = inputSegments[index]
            if (!seg) return null
            const mid = (seg.start + seg.end) / 2
            return (
              <g key={`input-${index}`}>
                <rect
                  x={INPUT_X}
                  y={seg.start}
                  width={BAR_WIDTH}
                  height={Math.max(0, seg.end - seg.start)}
                  rx={3}
                  fill={inputColors[index]}
                  tabIndex={0}
                  role="img"
                  aria-label={`${node.label}: ${formatCompact(node.value)} tokens`}
                  className="motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_backwards] motion-reduce:animate-none"
                  style={{ animationDelay: `${Math.min(index * 15, 180)}ms` }}
                  onMouseEnter={() => setHoveredNode(`input-${index}`)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onFocus={() => setHoveredNode(`input-${index}`)}
                  onBlur={() => setHoveredNode(null)}
                >
                  <title>
                    {node.label}: {formatCompact(node.value)} tokens
                  </title>
                </rect>
                <g pointerEvents="none">
                  {nodeTexts(
                    node.label,
                    node.value,
                    inputTotal,
                    INPUT_X - 12,
                    mid,
                    "end",
                  )}
                </g>
              </g>
            )
          })}

          {resolvedModels.map((node, index) => {
            const seg = modelSegments[index]
            if (!seg) return null
            const mid = (seg.start + seg.end) / 2
            return (
              <g key={`model-${index}`}>
                <rect
                  x={MODEL_X}
                  y={seg.start}
                  width={BAR_WIDTH}
                  height={Math.max(0, seg.end - seg.start)}
                  rx={3}
                  fill={modelColors[index]}
                  tabIndex={0}
                  role="img"
                  aria-label={`${node.label}: ${formatCompact(node.value)} tokens`}
                  className="motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_backwards] motion-reduce:animate-none"
                  style={{ animationDelay: `${Math.min(index * 15, 180)}ms` }}
                  onMouseEnter={() => setHoveredNode(`model-${index}`)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onFocus={() => setHoveredNode(`model-${index}`)}
                  onBlur={() => setHoveredNode(null)}
                >
                  <title>
                    {node.label}: {formatCompact(node.value)} tokens
                  </title>
                </rect>
                <g pointerEvents="none">
                  {nodeTexts(
                    node.label,
                    node.value,
                    modelTotal,
                    MODEL_X + BAR_WIDTH / 2,
                    mid,
                    "middle",
                  )}
                </g>
              </g>
            )
          })}

          {outcomes.map((node, index) => {
            const seg = outcomeSegments[index]
            if (!seg) return null
            const mid = (seg.start + seg.end) / 2
            return (
              <g key={`outcome-${index}`}>
                <rect
                  x={OUTCOME_X}
                  y={seg.start}
                  width={BAR_WIDTH}
                  height={Math.max(0, seg.end - seg.start)}
                  rx={3}
                  fill={outcomeColors[index]}
                  tabIndex={0}
                  role="img"
                  aria-label={`${node.label}: ${formatCompact(node.value)} tokens`}
                  className="motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_backwards] motion-reduce:animate-none"
                  style={{ animationDelay: `${Math.min(index * 15, 180)}ms` }}
                  onMouseEnter={() => setHoveredNode(`outcome-${index}`)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onFocus={() => setHoveredNode(`outcome-${index}`)}
                  onBlur={() => setHoveredNode(null)}
                >
                  <title>
                    {node.label}: {formatCompact(node.value)} tokens
                  </title>
                </rect>
                <g pointerEvents="none">
                  {nodeTexts(
                    node.label,
                    node.value,
                    outcomeTotal,
                    OUTCOME_X + BAR_WIDTH + 12,
                    mid,
                    "start",
                  )}
                </g>
              </g>
            )
          })}

          <text
            x={INPUT_X + BAR_WIDTH / 2}
            y={HEIGHT - 12}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={10}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            {formatCompact(inputTotal)}
          </text>
          <text
            x={MODEL_X + BAR_WIDTH / 2}
            y={HEIGHT - 12}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={10}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            {formatCompact(modelTotal)}
          </text>
          <text
            x={OUTCOME_X + BAR_WIDTH / 2}
            y={HEIGHT - 12}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={10}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            {formatCompact(outcomeTotal)}
          </text>
        </svg>
      )}
    </div>
  )
}

export { TokenFlow }
export type { TokenFlowModel, TokenFlowNode }
