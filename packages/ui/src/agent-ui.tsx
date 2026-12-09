import type * as React from "react"
import { cn } from "@kumi/utils"

/* -----------------------------------------------------------------------------
   Shared Agentic Building Blocks
   Pure ash-black matte instruments: deterministic 3x3 pixel marks, hairline KPI
   telemetry strips, explicit monochrome state pills, and instrument frames.
   -------------------------------------------------------------------------- */

function hashSeed(seed: string): number {
  let h = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * Deterministic 3x3 monochrome pixel sigil for agents and automated roles.
 * Symmetric left/right column bitmask gives each agent name an unmistakable geometric identity.
 */
function AgentMark({
  name,
  solid = false,
  active = false,
  size = "md",
  className,
}: {
  name: string
  /** Fill all 9 cells solid (used to distinguish human operator from agents). */
  solid?: boolean
  /** Diagonal shimmer twinkle while active. */
  active?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const hash = hashSeed(name || "agent")
  // 6 independent bits mirrored horizontally across columns 0 & 2 for clean symmetry
  const cells = Array.from({ length: 9 }, (_, idx) => {
    if (solid) return true
    const row = Math.floor(idx / 3)
    const col = idx % 3
    const symCol = col === 2 ? 0 : col
    const bitIndex = row * 2 + symCol
    if (idx === 4) return true // anchor center dot
    return ((hash >> bitIndex) & 1) === 1
  })

  const boxSize =
    size === "sm" ? "size-5 p-1" : size === "lg" ? "size-9 p-1.5" : "size-7 p-1.5"

  return (
    <span
      data-slot="agent-mark"
      aria-hidden
      className={cn(
        "inline-grid shrink-0 grid-cols-3 grid-rows-3 gap-[1.5px] rounded-md bg-muted/80 shadow-[var(--shadow-surface)]",
        boxSize,
        className,
      )}
    >
      {cells.map((lit, idx) => {
        const diag = Math.floor(idx / 3) + (idx % 3)
        return (
          <span
            key={idx}
            className={cn(
              "rounded-[1px] bg-foreground transition-opacity duration-200",
              !lit && "opacity-15",
              lit && active && "s02-twinkle",
            )}
            style={
              lit && active ? { animationDelay: `${diag * 160}ms` } : undefined
            }
          />
        )
      })}
    </span>
  )
}

type AgentPillStatus = "running" | "waiting" | "done" | "failed" | "paused" | "idle"

const PILL_TEXT: Record<AgentPillStatus, string> = {
  running: "Running",
  waiting: "Needs you",
  done: "Done",
  failed: "Failed",
  paused: "Paused",
  idle: "Idle",
}

function AgentStatusPill({
  status,
  label,
  className,
}: {
  status: AgentPillStatus
  label?: string
  className?: string
}) {
  const text = label ?? PILL_TEXT[status]
  return (
    <span
      data-slot="agent-status-pill"
      data-status={status}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-dotmatrix text-[0.65rem] tracking-wide whitespace-nowrap",
        status === "running" && "bg-foreground/10 text-foreground",
        status === "waiting" &&
          "bg-foreground text-background shadow-[var(--shadow-surface)]",
        status === "done" && "bg-muted/70 text-foreground/85",
        status === "failed" &&
          "bg-muted/80 text-foreground ring-1 ring-foreground/35",
        (status === "paused" || status === "idle") &&
          "bg-muted/50 text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          status === "waiting" && "bg-background s02-breathe",
          status === "running" && "bg-foreground s02-breathe",
          status === "done" && "bg-foreground/75",
          status === "failed" && "bg-foreground",
          (status === "paused" || status === "idle") && "bg-muted-foreground/60",
        )}
      />
      <span>{text}</span>
    </span>
  )
}

interface TelemetryCell {
  id?: string
  label: string
  value: React.ReactNode
  detail?: string
}

function AgentTelemetryStrip({
  cells,
  className,
}: {
  cells: TelemetryCell[]
  className?: string
}) {
  if (cells.length === 0) return null
  return (
    <div
      data-slot="agent-telemetry-strip"
      className={cn(
        "grid divide-y divide-border/25 rounded-xl bg-muted/35 sm:divide-x sm:divide-y-0",
        cells.length === 2 && "sm:grid-cols-2",
        cells.length === 3 && "sm:grid-cols-3",
        cells.length >= 4 && "grid-cols-2 sm:grid-cols-4",
        className,
      )}
    >
      {cells.map((cell, idx) => (
        <div
          key={cell.id ?? `${cell.label}-${idx}`}
          className="flex min-w-0 flex-col gap-0.5 px-3 py-2.5"
        >
          <span className="font-dotmatrix text-[0.6rem] tracking-[0.14em] text-muted-foreground uppercase">
            {cell.label}
          </span>
          <span className="truncate font-dotmatrix text-sm text-foreground tabular-nums">
            {cell.value}
          </span>
          {cell.detail ? (
            <span className="truncate text-[0.7rem] text-muted-foreground">
              {cell.detail}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

function AgentSurface({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex w-full flex-col gap-3.5 rounded-2xl bg-card p-3.5 text-card-foreground shadow-[var(--shadow-card)] sm:p-4",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}

function AgentSurfaceHeader({
  icon,
  title,
  subtitle,
  right,
  className,
}: {
  icon?: React.ReactNode
  title: React.ReactNode
  subtitle?: React.ReactNode
  right?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2.5",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {icon}
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="text-sm font-normal text-foreground">{title}</h3>
            {subtitle ? (
              <span className="truncate text-xs text-muted-foreground">
                {subtitle}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      {right ? <div className="flex shrink-0 items-center gap-1.5">{right}</div> : null}
    </div>
  )
}

export {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
}
export type { AgentPillStatus, TelemetryCell }
