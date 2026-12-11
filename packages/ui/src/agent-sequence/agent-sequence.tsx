import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  FlowArrowIcon as FlowArrow,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type AgentSequenceMessageType = "call" | "reply" | "retry"

interface AgentSequenceParticipant {
  id: string
  label: string
}

interface AgentSequenceMessage {
  from: string
  to: string
  label: string
  type?: AgentSequenceMessageType
}

const VIEW_WIDTH = 720
const BOX_Y = 16
const BOX_H = 34
const LIFELINE_TOP = BOX_Y + BOX_H + 8
const FIRST_MESSAGE_Y = 92
const ROW_H = 44

function AgentSequence({
  participants,
  messages,
  title = "Agent sequence",
  subtitle,
  showTelemetry = true,
  className,
}: {
  participants: AgentSequenceParticipant[]
  messages: AgentSequenceMessage[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const uid = React.useId().replace(/:/g, "")
  const [activeStep, setActiveStep] = React.useState<number>(messages.length > 0 ? 0 : -1)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing || messages.length === 0) return
    const id = window.setInterval(() => {
      setActiveStep((curr) => {
        if (curr >= messages.length - 1) {
          setPlaying(false)
          return curr
        }
        return curr + 1
      })
    }, 850)
    return () => window.clearInterval(id)
  }, [playing, messages.length])

  const count = Math.max(1, participants.length)
  const padX = Math.max(54, Math.min(88, 360 / count))
  const span = VIEW_WIDTH - padX * 2
  const centerX = (idx: number) =>
    count === 1 ? VIEW_WIDTH / 2 : padX + (idx / (count - 1)) * span
  const boxW = Math.min(138, Math.max(88, span / Math.max(1, count) - 14))

  const indexById = new Map(participants.map((p, i) => [p.id, i]))
  const height = FIRST_MESSAGE_Y + Math.max(1, messages.length) * ROW_H + 20

  const retryRuns: { startIndex: number; endIndex: number; x1: number; x2: number }[] = []
  messages.forEach((msg, idx) => {
    if ((msg.type ?? "call") !== "retry") return
    const f = indexById.get(msg.from)
    const t = indexById.get(msg.to)
    if (f === undefined || t === undefined) return
    const xMin = Math.min(centerX(f), centerX(t))
    const xMax = Math.max(centerX(f), centerX(t))
    const prev = retryRuns[retryRuns.length - 1]
    if (prev && prev.endIndex === idx - 1) {
      prev.endIndex = idx
      prev.x1 = Math.min(prev.x1, xMin)
      prev.x2 = Math.max(prev.x2, xMax)
    } else {
      retryRuns.push({ startIndex: idx, endIndex: idx, x1: xMin, x2: xMax })
    }
  })

  const retryCount = messages.filter((m) => m.type === "retry").length
  const replyCount = messages.filter((m) => m.type === "reply").length
  const selectedMsg = activeStep >= 0 ? messages[activeStep] : undefined

  const markerId = (kind: AgentSequenceMessageType) => `${uid}-${kind}`

  return (
    <AgentSurface
      data-slot="agent-sequence"
      aria-label={title}
      className={cn("max-w-3xl", className)}
    >
      <AgentSurfaceHeader
        icon={<FlowArrow size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={playing ? "running" : "done"}
              label={playing ? `Step ${activeStep + 1}/${messages.length}` : `${messages.length} Hops`}
            />
            {messages.length > 1 ? (
              <>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Reset sequence"
                  className="min-h-11 min-w-11 active:scale-95 sm:min-h-0 sm:min-w-0"
                  onClick={() => {
                    setPlaying(false)
                    setActiveStep(0)
                  }}
                >
                  <ArrowCounterClockwise size={12} weight="light" />
                </Button>
                <Button
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    if (!playing && activeStep >= messages.length - 1) setActiveStep(0)
                    setPlaying((p) => !p)
                  }}
                  className="min-h-11 gap-1 active:scale-[0.98] sm:min-h-0"
                >
                  {playing ? <Pause size={11} weight="light" /> : <Play size={11} weight="light" />}
                  {playing ? "Pause" : "Play"}
                </Button>
              </>
            ) : null}
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Participants", value: participants.length },
            { label: "Messages", value: messages.length },
            { label: "Retries", value: retryCount },
            { label: "Replies", value: replyCount },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto overscroll-contain pb-1">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="img"
          aria-label={`${title}: ${participants.length} actors, ${messages.length} messages`}
          className="h-auto w-full min-w-[540px]"
        >
          <defs>
            {(["call", "reply", "retry"] as const).map((kind) => (
              <marker
                key={kind}
                id={markerId(kind)}
                markerWidth="8"
                markerHeight="8"
                refX="6.5"
                refY="4"
                orient="auto"
              >
                <path
                  d="M0,0 L8,4 L0,8 z"
                  style={{
                    fill:
                      kind === "reply"
                        ? "var(--rx-sky)"
                        : kind === "retry"
                          ? "var(--rx-amber)"
                          : "var(--brand)",
                  }}
                />
              </marker>
            ))}
          </defs>

          {retryRuns.map((run, runIndex) => {
            const rectX = Math.max(8, run.x1 - 56)
            const rectX2 = Math.min(VIEW_WIDTH - 8, run.x2 + 56)
            const rectY = FIRST_MESSAGE_Y + run.startIndex * ROW_H - 22
            const rectY2 = FIRST_MESSAGE_Y + run.endIndex * ROW_H + 22
            const n = run.endIndex - run.startIndex + 1
            const tag = `RETRY ×${n}`
            const tagW = tag.length * 6.2 + 16
            return (
              <g key={runIndex}>
                <rect
                  x={rectX}
                  y={rectY}
                  width={rectX2 - rectX}
                  height={rectY2 - rectY}
                  rx="8"
                  fill="var(--muted)"
                  fillOpacity="0.22"
                  stroke="var(--rx-amber)"
                  strokeOpacity="0.5"
                  strokeDasharray="4 4"
                />
                <rect x={rectX + 8} y={rectY - 9} width={tagW} height="18" rx="5" fill="var(--foreground)" />
                <text
                  x={rectX + 8 + tagW / 2}
                  y={rectY + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  style={{ fill: "var(--background)", fontFamily: "var(--font-dotmatrix)" }}
                >
                  {tag}
                </text>
              </g>
            )
          })}

          {participants.map((p, idx) => {
            const x = centerX(idx)
            const highlighted = selectedMsg && (selectedMsg.from === p.id || selectedMsg.to === p.id)
            return (
              <g key={p.id}>
                <line
                  x1={x}
                  x2={x}
                  y1={LIFELINE_TOP}
                  y2={height - 10}
                  stroke="var(--border)"
                  strokeWidth="1.25"
                  strokeDasharray="3 5"
                />
                <rect
                  x={x - boxW / 2}
                  y={BOX_Y}
                  width={boxW}
                  height={BOX_H}
                  rx="8"
                  fill={highlighted ? "var(--brand)" : "var(--muted)"}
                  className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                />
                <text
                  x={x}
                  y={BOX_Y + BOX_H / 2 + 4.5}
                  textAnchor="middle"
                  fontSize="12"
                  style={{
                    fill: highlighted ? "var(--brand-foreground)" : "var(--foreground)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {p.label}
                </text>
              </g>
            )
          })}

          <g className="s02-list-in">
          {messages.map((msg, idx) => {
            const fromIndex = indexById.get(msg.from)
            const toIndex = indexById.get(msg.to)
            if (fromIndex === undefined || toIndex === undefined) return null
            const kind = msg.type ?? "call"
            const y = FIRST_MESSAGE_Y + idx * ROW_H
            const x1 = centerX(fromIndex)
            const x2 = centerX(toIndex)
            const isSelf = fromIndex === toIndex
            const isSelected = activeStep === idx
            const dimmed = playing && idx > activeStep
            const stroke =
              kind === "reply"
                ? "var(--rx-sky)"
                : kind === "retry"
                  ? "var(--rx-amber)"
                  : "var(--brand)"
            const chipW = Math.min(260, msg.label.length * 6.3 + 18)
            const rawChipX = isSelf ? x1 + 44 : (x1 + x2) / 2
            const chipX = Math.min(VIEW_WIDTH - chipW / 2 - 8, Math.max(chipW / 2 + 8, rawChipX))

            return (
              <g key={idx}>
                <g
                  opacity={dimmed ? 0.25 : 1}
                  role="button"
                  tabIndex={0}
                  aria-label={`Hop ${idx + 1}: ${msg.from} to ${msg.to} — ${msg.label}`}
                  aria-pressed={isSelected}
                  className="cursor-pointer outline-none transition-opacity duration-200 ease-[var(--ease-snappy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setPlaying(false)
                      setActiveStep(idx)
                    }
                  }}
                  onClick={() => {
                    setPlaying(false)
                    setActiveStep(idx)
                  }}
                >
                  {/* 44px row hit area: the visible line is 1–2px thin. */}
                  <rect x={0} y={y - 32} width={VIEW_WIDTH} height={ROW_H} fill="transparent" />
                  {isSelf ? (
                    <path
                      d={`M ${x1} ${y - 8} C ${x1 + 52} ${y - 8}, ${x1 + 52} ${y + 16}, ${x1 + 2} ${y + 16}`}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={isSelected ? 2 : 1.35}
                      strokeDasharray={kind === "reply" ? "5 4" : undefined}
                      markerEnd={`url(#${markerId(kind)})`}
                      className="transition-[stroke,stroke-width] duration-200 ease-[var(--ease-snappy)]"
                    />
                  ) : (
                    <line
                      x1={x1}
                      x2={x2}
                      y1={y}
                      y2={y}
                      stroke={stroke}
                      strokeWidth={isSelected ? 2 : 1.35}
                      strokeDasharray={kind === "reply" ? "5 4" : undefined}
                      markerEnd={`url(#${markerId(kind)})`}
                      className="transition-[stroke,stroke-width] duration-200 ease-[var(--ease-snappy)]"
                    />
                  )}
                  <rect
                    x={chipX - chipW / 2}
                    y={y - 25}
                    width={chipW}
                    height="18"
                    rx="6"
                    fill={isSelected ? "var(--brand)" : "var(--muted)"}
                    className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                  />
                  <text
                    x={chipX}
                    y={y - 12.5}
                    textAnchor="middle"
                    fontSize="10"
                    style={{
                      fill: isSelected ? "var(--brand-foreground)" : "var(--foreground)",
                      fontFamily: "var(--font-dotmatrix)",
                    }}
                  >
                    {msg.label}
                  </text>
                </g>
              </g>
            )
          })}
          </g>
        </svg>
      </div>

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs"
      >
        {selectedMsg ? (
          <>
            <span className="font-dotmatrix text-foreground">
              {selectedMsg.from} → {selectedMsg.to} · {(selectedMsg.type ?? "call").toUpperCase()}
            </span>
            <span className="truncate text-muted-foreground">{selectedMsg.label}</span>
          </>
        ) : (
          <span className="text-muted-foreground">Click any hop to inspect actors</span>
        )}
      </div>
    </AgentSurface>
  )
}

export { AgentSequence }
export type { AgentSequenceMessage, AgentSequenceMessageType, AgentSequenceParticipant }
