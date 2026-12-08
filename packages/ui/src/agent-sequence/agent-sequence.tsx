import * as React from "react"
import { ArrowsLeftRight } from "@phosphor-icons/react"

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

interface RetryRun {
  startIndex: number
  endIndex: number
  x1: number
  x2: number
}

const VIEW_WIDTH = 760
const BOX_Y = 10
const BOX_H = 36
const FIRST_MESSAGE_Y = 92
const ROW_H = 48
const LIFELINE_TOP = 56

function AgentSequence({
  participants,
  messages,
  title = "Sequence",
  className,
}: {
  participants: AgentSequenceParticipant[]
  messages: AgentSequenceMessage[]
  title?: string
  className?: string
}) {
  const rawId = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const markerId = (kind: string) => `agent-sequence-${rawId}-${kind}`

  const slot = participants.length > 0 ? VIEW_WIDTH / participants.length : VIEW_WIDTH
  const centerX = (index: number) => slot * index + slot / 2
  const boxW = Math.min(176, slot - 16)
  const height = FIRST_MESSAGE_Y + messages.length * ROW_H + 8

  const indexById = new Map(participants.map((participant, index) => [participant.id, index]))

  const retryRuns: RetryRun[] = []
  messages.forEach((message, index) => {
    if (message.type !== "retry") return
    const fromIndex = indexById.get(message.from)
    const toIndex = indexById.get(message.to)
    if (fromIndex === undefined || toIndex === undefined) return
    const runX1 = Math.min(centerX(fromIndex), centerX(toIndex))
    const runX2 = Math.max(centerX(fromIndex), centerX(toIndex))
    const last = retryRuns[retryRuns.length - 1]
    if (last && last.endIndex === index - 1) {
      last.endIndex = index
      last.x1 = Math.min(last.x1, runX1)
      last.x2 = Math.max(last.x2, runX2)
    } else {
      retryRuns.push({ startIndex: index, endIndex: index, x1: runX1, x2: runX2 })
    }
  })

  return (
    <div
      data-slot="agent-sequence"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ArrowsLeftRight weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {participants.length} PARTICIPANTS · {messages.length} MESSAGES
        </p>
      </div>

      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
        role="img"
        aria-label={`${title}: ${messages.length} messages between ${participants.length} participants`}
        className="h-auto w-full"
      >
        <title>{title}</title>
        <defs>
          {(
            [
              ["call", "var(--foreground)"],
              ["reply", "var(--muted-foreground)"],
              ["retry", "var(--rx-amber)"],
            ] as const
          ).map(([kind, fill]) => (
            <marker
              key={kind}
              id={markerId(kind)}
              markerWidth="9"
              markerHeight="9"
              refX="7"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 z" style={{ fill }} />
            </marker>
          ))}
        </defs>

        {retryRuns.map((run, runIndex) => {
          const rectX = Math.max(8, run.x1 - 64)
          const rectX2 = Math.min(VIEW_WIDTH - 8, run.x2 + 64)
          const rectY = FIRST_MESSAGE_Y + run.startIndex * ROW_H - 22
          const rectY2 = FIRST_MESSAGE_Y + run.endIndex * ROW_H + 22
          const count = run.endIndex - run.startIndex + 1
          const label = `retry ×${count}`
          const labelW = label.length * 6.4 + 16
          return (
            <g key={runIndex}>
              <rect
                x={rectX}
                y={rectY}
                width={rectX2 - rectX}
                height={rectY2 - rectY}
                rx="10"
                fill="none"
                stroke="var(--rx-amber)"
                strokeOpacity="0.55"
                strokeDasharray="5 4"
              />
              <rect x={rectX + 10} y={rectY - 9} width={labelW} height="18" rx="9" fill="var(--rx-amber)" />
              <text
                x={rectX + 10 + labelW / 2}
                y={rectY + 4}
                textAnchor="middle"
                fontSize="10"
                style={{ fill: "var(--background)", fontFamily: "var(--font-dotmatrix)" }}
              >
                {label}
              </text>
            </g>
          )
        })}

        {participants.map((participant, index) => (
          <g key={participant.id}>
            <line
              x1={centerX(index)}
              x2={centerX(index)}
              y1={LIFELINE_TOP}
              y2={height - 10}
              stroke="var(--border)"
              strokeWidth="1.5"
              strokeDasharray="3 5"
            />
            <rect
              x={centerX(index) - boxW / 2}
              y={BOX_Y}
              width={boxW}
              height={BOX_H}
              rx="10"
              fill="var(--muted)"
            />
            <text
              x={centerX(index)}
              y={BOX_Y + BOX_H / 2 + 5}
              textAnchor="middle"
              fontSize="13"
              style={{ fill: "var(--foreground)", fontFamily: "var(--font-sans)" }}
            >
              {participant.label}
            </text>
          </g>
        ))}

        {messages.map((message, index) => {
          const fromIndex = indexById.get(message.from)
          const toIndex = indexById.get(message.to)
          if (fromIndex === undefined || toIndex === undefined) return null
          const type = message.type ?? "call"
          const y = FIRST_MESSAGE_Y + index * ROW_H
          const x1 = centerX(fromIndex)
          const x2 = centerX(toIndex)
          const isSelf = fromIndex === toIndex
          const stroke =
            type === "retry" ? "var(--rx-amber)" : type === "reply" ? "var(--muted-foreground)" : "var(--foreground)"
          const chipW = Math.min(260, message.label.length * 6.4 + 18)
          const rawChipX = isSelf ? x1 + 44 : (x1 + x2) / 2
          const chipX = Math.min(VIEW_WIDTH - chipW / 2 - 8, Math.max(chipW / 2 + 8, rawChipX))

          return (
            <g key={index}>
              {isSelf ? (
                <path
                  d={`M ${x1} ${y - 8} C ${x1 + 52} ${y - 8}, ${x1 + 52} ${y + 16}, ${x1 + 2} ${y + 16}`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="1.5"
                  strokeDasharray={type === "reply" ? "5 4" : undefined}
                  markerEnd={`url(#${markerId(type)})`}
                />
              ) : (
                <line
                  x1={x1}
                  x2={x2}
                  y1={y}
                  y2={y}
                  stroke={stroke}
                  strokeWidth="1.5"
                  strokeDasharray={type === "reply" ? "5 4" : undefined}
                  markerEnd={`url(#${markerId(type)})`}
                />
              )}
              <rect
                x={chipX - chipW / 2}
                y={y - 26}
                width={chipW}
                height="19"
                rx="9.5"
                fill="var(--muted)"
              />
              <text
                x={chipX}
                y={y - 12.5}
                textAnchor="middle"
                fontSize="10.5"
                style={{
                  fill: type === "reply" ? "var(--muted-foreground)" : "var(--foreground)",
                  fontFamily: "var(--font-dotmatrix)",
                }}
              >
                {message.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Message legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="inline-block h-px w-5 bg-foreground" /> CALL
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="inline-block h-px w-5 border-t border-dashed border-muted-foreground" /> REPLY
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="inline-block h-px w-5 bg-rx-amber" /> RETRY LOOP
        </span>
      </div>
    </div>
  )
}

export { AgentSequence }
export type { AgentSequenceMessage, AgentSequenceMessageType, AgentSequenceParticipant }
