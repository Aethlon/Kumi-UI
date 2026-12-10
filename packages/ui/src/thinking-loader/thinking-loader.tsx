import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { easeSmooth } from "../motion"
import { Spinner } from "../spinner/spinner"

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

const PHASE_LINE_REM = 1.25

/* Rotating Text: the phase label rolls vertically inside a one-line mask.
   Every phase is also laid out invisibly in the same grid cell, so the pill
   reserves the widest label and never resizes while phases advance. The
   exiting label rises out as the incoming one settles from below; both share
   the cell, so nothing reflows. Reduced motion renders the current phase as
   plain static text. */
function PhaseRoll({
  phases,
  index,
  reducedMotion,
}: {
  phases: string[]
  index: number
  reducedMotion: boolean
}) {
  const current = phases[index] ?? "Thinking"

  if (reducedMotion) {
    return (
      <span
        data-slot="thinking-loader-phase"
        data-motion="static"
        className="min-w-0 truncate text-sm font-normal text-foreground"
      >
        {current}
      </span>
    )
  }

  return (
    <span
      data-slot="thinking-loader-phase"
      data-motion="rolling"
      aria-hidden
      className="inline-grid min-w-0 max-w-full grid-cols-1 overflow-hidden align-middle"
      style={{ height: `${PHASE_LINE_REM}rem` }}
    >
      {phases.map((phase, reserveIndex) => (
        <span
          key={`reserve-${phase}-${reserveIndex}`}
          className="invisible col-start-1 row-start-1 min-w-0 truncate leading-5 whitespace-nowrap"
        >
          {phase}
        </span>
      ))}
      <AnimatePresence initial={false} mode="sync">
        <motion.span
          key={index}
          className="col-start-1 row-start-1 min-w-0 truncate leading-5 whitespace-nowrap text-sm font-normal text-foreground"
          initial={{ y: `${PHASE_LINE_REM * 0.9}rem`, opacity: 0, filter: "blur(3px)" }}
          animate={{ y: "0rem", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: `-${PHASE_LINE_REM * 0.9}rem`, opacity: 0, filter: "blur(3px)" }}
          transition={easeSmooth}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function ThinkingLoader({
  phases = ["Thinking"],
  intervalMs = 1600,
  showElapsed = true,
  paused = false,
  className,
}: {
  phases?: string[]
  intervalMs?: number
  showElapsed?: boolean
  /** Additive: freeze phase + elapsed advance (e.g. demo hover/handover). */
  paused?: boolean
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const [elapsed, setElapsed] = React.useState(0)
  const reducedMotion = useReducedMotion() ?? false

  React.useEffect(() => {
    if (reducedMotion || paused || phases.length <= 1 || intervalMs <= 0) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % phases.length)
    }, intervalMs)
    return () => window.clearInterval(timer)
    // phases.length, not phases: an inline array literal must not restart the
    // interval on every render or the phase would never advance.
  }, [reducedMotion, paused, phases.length, intervalMs])

  React.useEffect(() => {
    if (reducedMotion || paused || !showElapsed) return
    const timer = window.setInterval(() => {
      setElapsed((current) => current + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [reducedMotion, paused, showElapsed])

  const safeIndex = phases.length === 0 || reducedMotion ? 0 : index % phases.length
  const currentPhase = phases[safeIndex] ?? "Thinking"

  return (
    <div
      data-slot="thinking-loader"
      data-phase-index={safeIndex}
      data-paused={paused || undefined}
      data-reduced-motion={reducedMotion || undefined}
      data-motion={reducedMotion ? "static" : "rolling"}
      role="status"
      aria-label={currentPhase}
      className={cn(
        "inline-flex max-w-full min-w-0 flex-col gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        className,
      )}
    >
      <span className="inline-flex min-w-0 items-center gap-2.5">
        <Spinner
          aria-hidden
          role="presentation"
          className="size-3.5 shrink-0 text-brand transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
        <PhaseRoll phases={phases} index={safeIndex} reducedMotion={reducedMotion} />
        {showElapsed ? (
          <span
            aria-hidden
            data-slot="thinking-loader-elapsed"
            className="font-dotmatrix shrink-0 text-[0.65rem] text-muted-foreground tabular-nums"
          >
            {formatElapsed(elapsed)}
          </span>
        ) : null}
      </span>
      {phases.length > 1 ? (
        <span
          data-slot="thinking-loader-dots"
          className="flex items-center justify-center gap-1"
          aria-hidden
        >
          {phases.map((phase, dotIndex) => (
            <span
              key={`${phase}-${dotIndex}`}
              data-active={dotIndex === safeIndex || undefined}
              className={cn(
                "size-1 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                dotIndex === safeIndex ? "scale-125 bg-brand" : "bg-muted-foreground/35",
              )}
            />
          ))}
        </span>
      ) : null}
    </div>
  )
}

export { ThinkingLoader }
