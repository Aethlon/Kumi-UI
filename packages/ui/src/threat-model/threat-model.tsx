import * as React from "react"
import { ShieldWarningIcon as ShieldWarning } from "@kumi/icons"

import { cn } from "@kumi/utils"

type ThreatNodeKind = "actor" | "process" | "store" | "external"
type ThreatNodeTrust = "trusted" | "untrusted"
type ThreatFlowRisk = "ok" | "warn" | "high"

interface ThreatNode {
  id: string
  label: string
  kind: ThreatNodeKind
  trust?: ThreatNodeTrust
}

interface ThreatFlow {
  from: string
  to: string
  label: string
  risk?: ThreatFlowRisk
}

const VIEW_WIDTH = 640
const ZONE_W = 300
const LEFT_ZONE_X = 14
const RIGHT_ZONE_X = 326
const ZONE_TOP = 30
const NODE_W = 252
const NODE_H = 46
const NODE_PITCH = 68

const RISK_STROKE: Record<ThreatFlowRisk, string> = {
  ok: "var(--muted-foreground)",
  warn: "var(--rx-amber)",
  high: "var(--rx-rose)",
}

const KIND_LABEL: Record<ThreatNodeKind, string> = {
  actor: "ACTOR",
  process: "PROCESS",
  store: "STORE",
  external: "EXTERNAL",
}

function zoneOf(node: ThreatNode): ThreatNodeTrust {
  return node.trust ?? (node.kind === "external" ? "untrusted" : "trusted")
}

/* ThreatModel — data flow across two dashed trust boundaries. Nodes stack
   by grid inside their zone; risky flows are drawn in rose, watch in amber. */
function ThreatModel({
  nodes,
  flows,
  trustedLabel = "Trusted zone",
  untrustedLabel = "Public zone",
  title = "Threat model",
  className,
}: {
  nodes: ThreatNode[]
  flows: ThreatFlow[]
  trustedLabel?: string
  untrustedLabel?: string
  title?: string
  className?: string
}) {
  const rawId = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const markerRef = (risk: ThreatFlowRisk) => `threat-model-${rawId}-${risk}`

  const trusted = nodes.filter((node) => zoneOf(node) === "trusted")
  const untrusted = nodes.filter((node) => zoneOf(node) === "untrusted")
  const rows = Math.max(trusted.length, untrusted.length, 1)
  const height = ZONE_TOP + rows * NODE_PITCH + 14

  const position = new Map<string, { cx: number; cy: number }>()
  trusted.forEach((node, index) => {
    position.set(node.id, {
      cx: LEFT_ZONE_X + ZONE_W / 2,
      cy: ZONE_TOP + 22 + index * NODE_PITCH + NODE_H / 2,
    })
  })
  untrusted.forEach((node, index) => {
    position.set(node.id, {
      cx: RIGHT_ZONE_X + ZONE_W / 2,
      cy: ZONE_TOP + 22 + index * NODE_PITCH + NODE_H / 2,
    })
  })

  const arcs = flows.flatMap((flow, index) => {
    const from = position.get(flow.from)
    const to = position.get(flow.to)
    if (!from || !to) return []
    const dx = to.cx - from.cx
    const dy = to.cy - from.cy
    const horizontal = Math.abs(dx) >= Math.abs(dy)
    const start = horizontal
      ? { x: from.cx + Math.sign(dx) * (NODE_W / 2), y: from.cy }
      : { x: from.cx, y: from.cy + Math.sign(dy) * (NODE_H / 2) }
    const end = horizontal
      ? { x: to.cx - Math.sign(dx) * (NODE_W / 2 + 4), y: to.cy }
      : { x: to.cx, y: to.cy - Math.sign(dy) * (NODE_H / 2 + 4) }
    const bow = Math.min(42, Math.hypot(end.x - start.x, end.y - start.y) * 0.18)
    const control = horizontal
      ? { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 - bow }
      : { x: (start.x + end.x) / 2 + bow, y: (start.y + end.y) / 2 }
    const mid = {
      x: 0.25 * start.x + 0.5 * control.x + 0.25 * end.x,
      y: 0.25 * start.y + 0.5 * control.y + 0.25 * end.y,
    }
    const risk = flow.risk ?? "ok"
    return [
      {
        key: `${flow.from}-${flow.to}-${index}`,
        d: `M ${start.x} ${start.y} Q ${control.x} ${control.y}, ${end.x} ${end.y}`,
        stroke: RISK_STROKE[risk],
        marker: risk,
        width: risk === "high" ? 2.25 : 1.5,
        opacity: risk === "ok" ? 0.6 : 0.9,
        label: flow.label,
        labelX: mid.x,
        labelY: mid.y - 7,
        risk,
      },
    ]
  })

  const counts: Record<ThreatFlowRisk, number> = { ok: 0, warn: 0, high: 0 }
  for (const flow of flows) counts[flow.risk ?? "ok"] += 1

  const zoneX = (trust: ThreatNodeTrust) => (trust === "trusted" ? LEFT_ZONE_X : RIGHT_ZONE_X)
  const nodeX = (trust: ThreatNodeTrust) => zoneX(trust) + (ZONE_W - NODE_W) / 2

  return (
    <section
      data-slot="threat-model"
      data-flow-counts={`${counts.ok}/${counts.warn}/${counts.high}`}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldWarning size={15} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p
          key={`${counts.ok}/${counts.warn}/${counts.high}`}
          className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground tabular-nums uppercase motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          {flows.length} FLOWS · {counts.high} HIGH
        </p>
      </div>

      {nodes.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">No nodes in this model yet.</p>
      ) : (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="img"
          aria-label={`${title}: ${nodes.length} nodes across two trust zones, ${flows.length} flows, ${counts.high} high risk`}
          className="h-auto w-full"
        >
          <title>{title}</title>
          <defs>
            {(["ok", "warn", "high"] as ThreatFlowRisk[]).map((risk) => (
              <marker
                key={risk}
                id={markerRef(risk)}
                markerWidth="9"
                markerHeight="9"
                refX="7"
                refY="4.5"
                orient="auto"
              >
                <path d="M0,0 L9,4.5 L0,9 z" style={{ fill: RISK_STROKE[risk] }} />
              </marker>
            ))}
          </defs>

          {(["trusted", "untrusted"] as ThreatNodeTrust[]).map((trust) => (
            <g key={trust}>
              <rect
                x={zoneX(trust)}
                y={ZONE_TOP - 20}
                width={ZONE_W}
                height={height - ZONE_TOP + 4}
                rx="16"
                fill="none"
                stroke="var(--muted-foreground)"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
              <text
                x={zoneX(trust) + 14}
                y={ZONE_TOP - 6}
                fontSize="9.5"
                style={{
                  fill: "var(--muted-foreground)",
                  fontFamily: "var(--font-dotmatrix)",
                  letterSpacing: "0.1em",
                }}
              >
                {(trust === "trusted" ? trustedLabel : untrustedLabel).toUpperCase()}
              </text>
            </g>
          ))}

          {arcs.map((arc, arcIndex) => (
            <g
              key={arc.key}
              className="motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_both] motion-reduce:animate-none"
              style={{ animationDelay: `${Math.min(arcIndex * 24, 240)}ms` }}
            >
              <path
                d={arc.d}
                fill="none"
                stroke={arc.stroke}
                strokeOpacity={arc.opacity}
                strokeWidth={arc.width}
                markerEnd={`url(#${markerRef(arc.marker)})`}
              />
              <text
                x={arc.labelX}
                y={arc.labelY}
                textAnchor="middle"
                fontSize="10"
                style={{ fill: arc.stroke, fontFamily: "var(--font-dotmatrix)", letterSpacing: "0.03em" }}
              >
                {arc.label}
              </text>
            </g>
          ))}

          {nodes.map((node, nodeIndex) => {
            const trust = zoneOf(node)
            const pos = position.get(node.id)
            if (!pos) return null
            const x = nodeX(trust)
            const y = pos.cy - NODE_H / 2
            const external = node.kind === "external"
            return (
              <g
                key={node.id}
                data-node={node.id}
                className="motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_both] motion-reduce:animate-none"
                style={{ animationDelay: `${Math.min(nodeIndex * 24, 240)}ms` }}
              >
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx="12"
                  fill={external ? "none" : "var(--muted)"}
                  stroke={external ? "var(--muted-foreground)" : "none"}
                  strokeOpacity={external ? 0.55 : undefined}
                  strokeDasharray={external ? "5 4" : undefined}
                  strokeWidth="1.5"
                />
                <text
                  x={x + 14}
                  y={y + 20}
                  fontSize="13"
                  style={{ fill: "var(--foreground)", fontFamily: "var(--font-sans)" }}
                >
                  {node.label}
                </text>
                <text
                  x={x + 14}
                  y={y + 36}
                  fontSize="9"
                  style={{
                    fill: "var(--muted-foreground)",
                    fontFamily: "var(--font-dotmatrix)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {KIND_LABEL[node.kind]} · {trust.toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Flow risk legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span aria-hidden className="h-px w-5 bg-muted-foreground/70" /> OK · {counts.ok}
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-rx-amber tabular-nums">
          <span aria-hidden className="h-px w-5 bg-rx-amber" /> WARN · {counts.warn}
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-rx-rose tabular-nums">
          <span aria-hidden className="h-[2px] w-5 bg-rx-rose" /> HIGH · {counts.high}
        </span>
        <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          OK {counts.ok} / WARN {counts.warn} / HIGH {counts.high}
        </span>
      </div>
    </section>
  )
}

export { ThreatModel }
export type { ThreatFlow, ThreatFlowRisk, ThreatNode, ThreatNodeKind, ThreatNodeTrust }
