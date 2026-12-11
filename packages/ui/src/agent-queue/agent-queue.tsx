import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  CheckIcon as Check,
  MinusIcon as Minus,
  PauseIcon as Pause,
  PlayIcon as Play,
  PlusIcon as Plus,
  QueueIcon as Queue,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AgentQueuePriority = "high" | "normal" | "low"

interface AgentQueueWorker {
  id: string
  name: string
  busy?: boolean
  job?: string
  progress?: number
}

interface AgentQueueJob {
  id: string
  label: string
  priority?: AgentQueuePriority
}

const PRIORITY_STYLE: Record<AgentQueuePriority, string> = {
  high: "bg-rx-rose/15 text-rx-rose",
  normal: "bg-rx-sky/15 text-rx-sky",
  low: "bg-muted text-muted-foreground",
}

function clampPct(value: number) {
  return Math.max(0, Math.min(100, value))
}

function AgentQueue({
  workers,
  queue,
  depthHistory = [],
  title = "Queue",
  subtitle = "agent-jobs",
  showTelemetry = true,
  doneCount = 137,
  failedCount = 3,
  className,
}: {
  workers: AgentQueueWorker[]
  queue: AgentQueueJob[]
  depthHistory?: number[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  doneCount?: number
  failedCount?: number
  className?: string
}) {
  const uid = React.useId().replace(/:/g, "")
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [concurrency, setConcurrency] = React.useState(() => Math.max(1, workers.length))

  const busyCount = workers.filter((w) => w.busy).length
  /* A hand-shaped default trace: irregular sample spacing and depths so the
     sparkline reads like a real queue instead of a synthetic wave. */
  const DEFAULT_DEPTH = [3, 2, 4, 3, 6, 5, 8, 7, 5, 9, 6, 4, 3, 2]
  const depthValues = depthHistory.length > 0 ? depthHistory : DEFAULT_DEPTH
  const depthMax = Math.max(4, ...depthValues, queue.length)

  /* Deterministic x jitter keeps the samples irregular while staying stable
     across renders (no random in render). */
  const svgPoints = depthValues.map((value, i) => {
    const base =
      depthValues.length === 1 ? 220 : (i / (depthValues.length - 1)) * 432 + 4
    const jitter = depthValues.length > 2 ? ((i * 37) % 11) - 5 : 0
    const x = Math.min(436, Math.max(4, base + jitter))
    const y = 64 - clampPct((value / depthMax) * 56) - 4
    return { x, y, value }
  })

  const linePath = svgPoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ")
  const areaPath = `${linePath} L 440 68 L 0 68 Z`
  const lastPt = svgPoints[svgPoints.length - 1]
  const peakIndex = svgPoints.reduce(
    (best, point, index) => (point.value > svgPoints[best].value ? index : best),
    0,
  )
  const peak = svgPoints[peakIndex]
  const peakFrom = svgPoints[Math.max(0, peakIndex - 1)]
  const peakPath = `M ${peakFrom.x.toFixed(1)} ${peakFrom.y.toFixed(1)} L ${peak.x.toFixed(1)} ${peak.y.toFixed(1)}`

  return (
    <AgentSurface
      data-slot="agent-queue"
      aria-label={title}
      className={cn("max-w-4xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Queue size={15} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex flex-wrap items-center gap-1.5">
            <AgentStatusPill
              status={paused ? "waiting" : busyCount > 0 ? "running" : "idle"}
              label={paused ? "Paused · 9s" : `${busyCount} active`}
            />
            <Button
              size="xs"
              variant="secondary"
              onClick={() => setPaused((p) => !p)}
              className="gap-1"
            >
              {paused ? <Play size={11} weight="fill" /> : <Pause size={11} weight="fill" />}
              {paused ? "Resume" : "Pause"}
            </Button>
            <div className="inline-flex items-center rounded-lg border border-border/35 bg-muted/35 px-1">
              <button
                type="button"
                aria-label="Decrease concurrency"
                onClick={() => setConcurrency((c) => Math.max(1, c - 1))}
                className="grid size-6 place-items-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
              >
                <Minus size={11} weight="light" />
              </button>
              <span data-slot="agent-queue-concurrency" className="min-w-6 text-center font-dotmatrix text-xs text-foreground tabular-nums">
                {concurrency}
              </span>
              <button
                type="button"
                aria-label="Increase concurrency"
                onClick={() => setConcurrency((c) => Math.min(16, c + 1))}
                className="grid size-6 place-items-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
              >
                <Plus size={11} weight="light" />
              </button>
            </div>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Waiting", value: queue.length },
            { label: "Running", value: `${busyCount}/${concurrency}` },
            { label: "Throughput", value: paused ? "0/min" : "83/min" },
            { label: "Wait P95", value: "13s" },
          ]}
        />
      ) : null}

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_136px]">
        {/* Column 1: Queue list */}
        <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/25 bg-muted/20 p-3">
          <p className="text-micro">Queue {queue.length}</p>
          {queue.length > 0 ? (
            <ol className="grid max-h-72 gap-1.5 overflow-y-auto overscroll-contain pr-0.5">
              <AnimatePresence initial={false}>
                {queue.map((job, idx) => (
                  <motion.li
                    key={job.id}
                    layout={!reduceMotion}
                    layoutId={`agent-queue-job-${job.label}`}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -6 }}
                    transition={easeSnappy}
                    className="flex items-center gap-2 rounded-lg border border-border/20 bg-card/80 px-2.5 py-2"
                  >
                    <span className="w-4 shrink-0 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs text-foreground">
                      {job.label}
                    </span>
                    {job.priority ? (
                      <span
                        className={cn(
                          "shrink-0 rounded px-1.5 py-0.5 font-dotmatrix text-[0.58rem] uppercase",
                          PRIORITY_STYLE[job.priority],
                        )}
                      >
                        {job.priority}
                      </span>
                    ) : null}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          ) : (
            <div className="s02-pop-in flex flex-1 items-center justify-center py-8 text-xs text-muted-foreground motion-reduce:animate-none">
              Nothing waiting
            </div>
          )}
        </div>

        {/* Column 2: Active worker slots */}
        <div className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/25 bg-muted/20 p-3">
          <p className="text-micro">
            Workers {busyCount}/{workers.length}
          </p>
          <div className="grid gap-1.5">
            {workers.map((worker) => {
              const busy = Boolean(worker.busy)
              const progress = clampPct(worker.progress ?? 0)
              return (
                <div
                  key={worker.id}
                  data-busy={busy || undefined}
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-2 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    busy
                      ? "border-border/40 bg-card/90"
                      : "border-border/20 bg-muted/20",
                  )}
                >
                  <span className="inline-flex min-w-0 items-center gap-2 text-xs text-foreground">
                    <AgentMark name={worker.name} active={busy && !paused} size="sm" />
                    <span className="truncate">{worker.name}</span>
                  </span>

                  <div className="flex min-w-0 items-center gap-2">
                    {worker.job ? (
                      <span className="max-w-36 truncate rounded bg-rx-violet/12 px-2 py-0.5 font-dotmatrix text-[0.6rem] text-rx-violet">
                        {worker.job}
                      </span>
                    ) : (
                      <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                        READY
                      </span>
                    )}
                    <span className="font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
                      {paused ? "Paused" : busy ? `${Math.round(progress)}%` : "Idle"}
                    </span>
                  </div>

                  {busy ? (
                    <span
                      aria-hidden
                      data-slot="agent-queue-worker-progress"
                      className="block h-0.5 w-full overflow-hidden rounded-full bg-muted"
                    >
                      <span
                        className={cn(
                          "block h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                          paused ? "bg-rx-amber" : "bg-rx-sky",
                        )}
                        style={{ width: `${progress}%` }}
                      />
                    </span>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>

        {/* Column 3: Done / Failed KPI stack */}
        <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
          <div className="flex flex-col justify-between rounded-xl border border-rx-emerald/30 bg-rx-emerald/[0.05] p-3">
            <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.6rem] text-rx-emerald uppercase">
              <span className="grid size-4 place-items-center rounded bg-rx-emerald/20">
                <Check size={10} weight="bold" aria-hidden />
              </span>
              Done
            </span>
            <p key={doneCount} className="s02-pop-in mt-2 font-dotmatrix text-xl text-foreground tabular-nums motion-reduce:animate-none">
              {doneCount}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-rx-rose/30 bg-rx-rose/[0.05] p-3">
            <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.6rem] text-rx-rose uppercase">
              <span className="grid size-4 place-items-center rounded bg-rx-rose/20">
                <Warning size={10} weight="bold" aria-hidden />
              </span>
              Failed
            </span>
            <p key={failedCount} className="s02-pop-in mt-2 font-dotmatrix text-xl text-rx-rose tabular-nums motion-reduce:animate-none">
              {failedCount}
            </p>
          </div>
        </div>
      </div>

      {/* Queue depth glowing area trace */}
      <div className="grid gap-2 rounded-xl border border-border/25 bg-background/50 p-3">
        <div className="flex items-center justify-between font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
          <span>Queue depth</span>
          <span>96s ago → now</span>
        </div>
        <svg viewBox="0 0 440 72" className="h-16 w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id={`${uid}-area`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--rx-violet)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--rx-violet)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Sample stems: irregular spacing and heights read as a real trace. */}
          <g stroke="var(--rx-violet)" strokeOpacity="0.14" strokeWidth="1">
            {svgPoints.map((point, index) => (
              <line
                key={`stem-${index}`}
                x1={point.x}
                x2={point.x}
                y1={point.y + 4}
                y2={68}
              />
            ))}
          </g>
          <motion.path
            d={areaPath}
            fill={`url(#${uid}-area)`}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            data-slot="agent-queue-depth-line"
            d={linePath}
            fill="none"
            stroke="var(--rx-violet)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* One highlighted span: the peak run draws in late and is labelled,
              so the trace explains itself instead of being decoration. */}
          {peakIndex > 0 ? (
            <motion.path
              d={peakPath}
              fill="none"
              stroke="var(--rx-violet)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : null}
          {/* Sample nodes: radius encodes depth, the peak prints its value. */}
          {svgPoints.map((point, index) => (
            <circle
              key={`node-${index}`}
              cx={point.x}
              cy={point.y}
              r={index === peakIndex ? 3.2 : 1.4 + (point.value / depthMax) * 1.4}
              fill="var(--rx-violet)"
              fillOpacity={index === peakIndex ? 1 : 0.45}
              className={index === peakIndex ? "s02-pop-in motion-reduce:animate-none" : undefined}
            />
          ))}
          {peak ? (
            <text
              x={Math.min(414, Math.max(26, peak.x))}
              y={Math.max(10, peak.y - 7)}
              textAnchor="middle"
              fill="var(--rx-violet)"
              className="font-dotmatrix text-[9px] tracking-widest uppercase"
            >
              {`peak ${peak.value}`}
            </text>
          ) : null}
          {lastPt ? (
            <circle
              cx={lastPt.x}
              cy={lastPt.y}
              r="2"
              fill="var(--rx-violet)"
              className="s02-pop-in motion-reduce:animate-none"
            />
          ) : null}
        </svg>
      </div>
    </AgentSurface>
  )
}

export { AgentQueue }
export type { AgentQueueJob, AgentQueuePriority, AgentQueueWorker }
