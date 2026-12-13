import * as React from "react"

import { CheckIcon, SparkleIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  runTimelinePillVariants,
  runTimelineVariants,
  type RunTimelineVariantProps,
} from "./run-timeline.variants"
import type { RunTimelineProps, RunTimelineStatus } from "./run-timeline.types"

const DOT_PATTERN: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--foreground) 16%, transparent) 1px, transparent 1.4px)",
  backgroundSize: "6px 6px",
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function pad2(n: number) {
  return String(n).padStart(2, "0")
}

function parseClock(value: string | undefined): number {
  if (value) {
    const match = value.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/)
    if (match) {
      return (
        Number(match[1]) * 3600 + Number(match[2]) * 60 + (match[3] ? Number(match[3]) : 0)
      )
    }
  }
  const now = new Date()
  return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
}

function formatClock(totalSeconds: number): string {
  const wrapped = ((Math.floor(totalSeconds) % 86400) + 86400) % 86400
  const h = Math.floor(wrapped / 3600)
  const m = Math.floor((wrapped % 3600) / 60)
  const s = wrapped % 60
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`
}

function formatDuration(seconds: number): string {
  if (seconds < 1) return `${Math.round(seconds * 1000)} ms`
  if (seconds < 60) return `${Number(seconds.toFixed(1))} s`
  const mins = Math.floor(seconds / 60)
  const secs = Math.round(seconds % 60)
  return secs ? `${mins} min ${secs} s` : `${mins} min`
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(onChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {}
  const mql = window.matchMedia(REDUCED_MOTION_QUERY)
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }
  mql.addListener?.(onChange)
  return () => mql.removeListener?.(onChange)
}

/**
 * Fresh reduced-motion read per mount. Motion's useReducedMotion caches its
 * first matchMedia result in a module singleton, which leaks across test
 * files sharing a worker and can permanently disable autoplay.
 */
function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () =>
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia(REDUCED_MOTION_QUERY).matches
        : false,
    () => false,
  )
}

function RunTimeline({
  title,
  subtitle,
  steps,
  current: controlledCurrent,
  progress: controlledProgress,
  autoplay = false,
  stepMs = 1400,
  loop = false,
  startedAt,
  status: controlledStatus,
  footNote = "The run goes on if you leave this page.",
  showStop = true,
  onStop,
  onFinish,
  className,
  variant,
  size,
  ...props
}: RunTimelineProps & RunTimelineVariantProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [elapsedMs, setElapsedMs] = React.useState(0)
  const [stopped, setStopped] = React.useState(false)
  const finishFired = React.useRef(false)
  const listRef = React.useRef<HTMLDivElement>(null)
  const rowRefs = React.useRef(new Map<string, HTMLDivElement>())
  const baseSeconds = React.useMemo(() => parseClock(startedAt), [startedAt])

  const durations = React.useMemo(
    () => steps.map((step) => Math.max(0.05, step.seconds ?? stepMs / 1000)),
    [steps, stepMs],
  )
  const totalSeconds = durations.reduce((sum, d) => sum + d, 0)
  const stepsKey = steps.map((s) => `${s.id}:${s.seconds ?? ""}`).join("|")

  const uncontrolled = controlledCurrent === undefined && controlledProgress === undefined
  const playing = autoplay && uncontrolled && !reduceMotion && !stopped

  React.useEffect(() => {
    setElapsedMs(0)
    setStopped(false)
    finishFired.current = false
    // Reset playback identity when the step list itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepsKey])

  React.useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setElapsedMs((value) => value + 50)
    }, 50)
    return () => clearInterval(id)
  }, [playing])

  // Derive active step + within-step progress.
  let activeIndex = 0
  let activeProgress = 0
  let elapsedSeconds = 0
  if (uncontrolled) {
    elapsedSeconds = elapsedMs / 1000
    let remaining = elapsedSeconds
    activeIndex = steps.length
    for (let i = 0; i < durations.length; i++) {
      if (remaining < durations[i]) {
        activeIndex = i
        activeProgress = durations[i] > 0 ? remaining / durations[i] : 1
        break
      }
      remaining -= durations[i]
    }
    if (activeIndex >= steps.length) activeProgress = 1
  } else {
    activeIndex = clamp(controlledCurrent ?? 0, 0, steps.length)
    activeProgress = clamp(controlledProgress ?? 0, 0, 1)
    elapsedSeconds =
      durations.slice(0, activeIndex).reduce((sum, d) => sum + d, 0) +
      activeProgress * (durations[activeIndex] ?? 0)
    if (activeIndex >= steps.length) elapsedSeconds = totalSeconds
  }
  const finished = steps.length > 0 && activeIndex >= steps.length
  const doneCount = finished ? steps.length : activeIndex

  React.useEffect(() => {
    if (!playing || !finished || finishFired.current) return
    finishFired.current = true
    onFinish?.()
    if (loop) {
      const id = setTimeout(() => {
        finishFired.current = false
        setElapsedMs(0)
      }, 700)
      return () => clearTimeout(id)
    }
  }, [playing, finished, loop, onFinish])

  const status: RunTimelineStatus =
    controlledStatus ??
    (stopped
      ? "stopped"
      : finished
        ? "done"
        : autoplay || controlledCurrent !== undefined
          ? "running"
          : "idle")

  const activeStep = !finished ? steps[activeIndex] : undefined

  React.useEffect(() => {
    const container = listRef.current
    const activeId = activeStep?.id
    if (!container || !activeId) return
    const row = rowRefs.current.get(activeId)
    if (row) container.scrollTop = Math.max(0, row.offsetTop - 8)
  }, [activeIndex, activeStep?.id])

  if (!steps?.length) return null

  function handleStop() {
    if (uncontrolled) setStopped(true)
    onStop?.()
  }

  const cumBefore = durations.slice(0, activeIndex).reduce((sum, d) => sum + d, 0)
  const playheadPct =
    totalSeconds > 0
      ? ((finished ? totalSeconds : cumBefore + activeProgress * (durations[activeIndex] ?? 0)) /
          totalSeconds) *
        100
      : 0
  const clock = formatClock(baseSeconds + (finished ? totalSeconds : elapsedSeconds))
  const ticks = [0, 1 / 3, 2 / 3, 1].map((fraction) =>
    formatClock(baseSeconds + totalSeconds * fraction),
  )

  return (
    <div
      data-slot="run-timeline"
      className={cn(runTimelineVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-md border border-brand/30 bg-brand/15 text-brand"
          >
            <CheckIcon size={14} weight="light" />
          </span>
          <div className="min-w-0">
            {title ? (
              <p className="truncate text-sm font-normal text-foreground">{title}</p>
            ) : null}
            {subtitle ? (
              <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {clock}
          </span>
          <span className={runTimelinePillVariants({ tone: status })} role="status">
            {status === "running" ? (
              <SparkleIcon
                size={11}
                weight="light"
                aria-hidden
                className="motion-safe:animate-[s02-breathe_1.8s_ease-in-out_infinite]"
              />
            ) : status === "done" ? (
              <CheckIcon size={11} weight="light" aria-hidden />
            ) : status === "stopped" ? (
              <XIcon size={11} weight="light" aria-hidden />
            ) : null}
            {status === "running"
              ? "Running"
              : status === "done"
                ? "Done"
                : status === "stopped"
                  ? "Stopped"
                  : "Idle"}
          </span>
        </div>
      </div>

      <div className="relative rounded-xl border border-border/30 bg-background/40 px-3 pt-3 pb-3 sm:px-4">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-px bg-foreground/5"
          style={{ left: "25%" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-foreground/5"
          style={{ left: "50%" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-foreground/5"
          style={{ left: "75%" }}
        />
        <div className="flex justify-between px-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="relative mt-0.5 h-5" aria-hidden>
          {activeStep && status !== "stopped" ? (
            <div
              key={activeStep.id}
              className="s02-list-in absolute top-0 z-10 flex -translate-x-1/2 items-center gap-1.5 text-xs whitespace-nowrap"
              style={{
                left: `clamp(64px, ${playheadPct}%, calc(100% - 64px))`,
              }}
            >
              {status === "running" ? (
                <span className="size-1.5 rounded-full bg-brand shadow-[0_0_5px_var(--brand)] motion-safe:animate-[s02-breathe_1.6s_ease-in-out_infinite]" />
              ) : null}
              <span className="font-normal text-foreground">{activeStep.label}</span>
              {status === "running" ? (
                <span className="font-normal text-muted-foreground">Working</span>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="relative">

          <div
            role="progressbar"
            aria-label={typeof title === "string" ? title : "Run progress"}
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={doneCount}
            aria-valuetext={`${doneCount} of ${steps.length} finished`}
            className="relative flex h-8 items-stretch gap-[3px] overflow-hidden rounded-lg border border-border/30 p-[3px]"
            style={DOT_PATTERN}
          >
            <span
              aria-hidden
              className="z-10 grid w-7 shrink-0 place-items-center self-stretch rounded-md border border-brand/30 bg-brand/15 text-brand"
            >
              <CheckIcon size={13} weight="light" />
            </span>
            {steps.map((step, index) => {
              const state = finished || index < activeIndex ? "done" : index === activeIndex ? "active" : "upcoming"
              return (
                <div
                  key={step.id}
                  aria-hidden
                  className="relative min-w-0 flex-1 overflow-hidden rounded-md"
                  style={{ flexGrow: durations[index] }}
                >
                  {state === "done" ? (
                    <div className="absolute inset-0 rounded-md bg-foreground/25" />
                  ) : state === "active" ? (
                    <>
                      <div
                        className="absolute inset-y-0 left-0 rounded-md bg-brand motion-reduce:transition-none"
                        style={{
                          width: `${activeProgress * 100}%`,
                          background:
                            "linear-gradient(90deg, color-mix(in srgb, var(--brand) 30%, transparent), var(--brand))",
                          transition: "width 60ms linear",
                        }}
                      />
                      <span className="absolute top-1/2 right-0 flex h-[74%] w-[13px] -translate-y-1/2 translate-x-1/2 flex-col items-center justify-center gap-[3px] rounded-full border border-brand/70 bg-foreground shadow-[var(--shadow-surface)]">
                        <span className="size-[3px] rounded-full bg-background/50" />
                        <span className="size-[3px] rounded-full bg-background/50" />
                      </span>
                    </>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-normal text-foreground">Steps</p>
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {doneCount} of {steps.length} finished
          </p>
        </div>

        <div
          ref={listRef}
          className="mt-2.5 max-h-36 overflow-y-auto rounded-xl border border-border/30 bg-background/40 [mask-image:linear-gradient(to_bottom,transparent,black_14px,black_calc(100%-14px),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((step, index) => {
            const state = finished || index < activeIndex ? "done" : index === activeIndex ? "active" : "upcoming"
            const durationLabel =
              step.duration ?? (step.seconds != null ? formatDuration(step.seconds) : undefined)
            return (
              <div
                key={step.id}
                ref={(node) => {
                  if (node) rowRefs.current.set(step.id, node)
                  else rowRefs.current.delete(step.id)
                }}
                data-step-state={state}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-3",
                  index > 0 && "border-t border-border/20",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-[18px] shrink-0 place-items-center rounded-[5px] border",
                    state === "done" && "border-transparent bg-foreground/30 text-background",
                    state === "active" && "border-brand/70 bg-brand/15 text-brand",
                    state === "upcoming" && "border-border/60 bg-transparent",
                  )}
                >
                  {state === "done" ? (
                    <CheckIcon size={11} weight="bold" />
                  ) : state === "active" ? (
                    <span className="size-1.5 rounded-full bg-brand motion-safe:animate-[s02-breathe_1.6s_ease-in-out_infinite]" />
                  ) : null}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-sm font-normal",
                      state === "upcoming" ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    {step.label}
                  </p>
                  {step.detail ? (
                    <p className="truncate text-xs font-normal text-muted-foreground">{step.detail}</p>
                  ) : null}
                </div>
                {state === "active" && status === "running" ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand/40 bg-brand/15 px-2 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-brand uppercase">
                    <SparkleIcon
                      size={10}
                      weight="light"
                      aria-hidden
                      className="motion-safe:animate-[s02-breathe_1.8s_ease-in-out_infinite]"
                    />
                    Working
                  </span>
                ) : durationLabel ? (
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {durationLabel}
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-normal text-muted-foreground">{footNote}</p>
        {showStop && status === "running" ? (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={handleStop}
            className="min-h-11 shrink-0 sm:min-h-8"
          >
            Stop
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { RunTimeline }
