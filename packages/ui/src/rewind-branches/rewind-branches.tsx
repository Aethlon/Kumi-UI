import * as React from "react"
import { ArrowCounterClockwiseIcon as ArrowCounterClockwise } from "@kumi/icons"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

interface RewindCheckpoint {
  id: string
  label: string
  time?: string
  active?: boolean
}

const VIEW_WIDTH = 600
const MAIN_X = 30
const BRANCH_X = 232
const ROW_H = 56
const PAD_TOP = 26

/* RewindBranches — git graph of a run. Selecting a checkpoint behind the
   head forks an S-curve into a brand lane for the new attempt, while the
   abandoned future stays on the main lane, dashed and faded. */
function RewindBranches({
  checkpoints,
  newAttempt = ["Retry with a new plan", "Verify the fix"],
  branchLabel = "New attempt",
  activeId,
  defaultActiveId,
  onSelect,
  title = "Rewind & branch",
  className,
}: {
  checkpoints: RewindCheckpoint[]
  newAttempt?: string[]
  branchLabel?: string
  activeId?: string
  defaultActiveId?: string
  onSelect?: (id: string) => void
  title?: string
  className?: string
}) {
  const flaggedId = checkpoints.find((checkpoint) => checkpoint.active)?.id
  const lastId = checkpoints[checkpoints.length - 1]?.id
  const reduceMotion = useReducedMotion()
  const [internalId, setInternalId] = React.useState<string | undefined>(
    defaultActiveId ?? flaggedId,
  )
  const active = activeId ?? internalId ?? lastId
  const activeIndex = Math.max(
    0,
    checkpoints.findIndex((checkpoint) => checkpoint.id === active),
  )

  function select(id: string) {
    if (activeId === undefined) setInternalId(id)
    onSelect?.(id)
  }

  const forked = checkpoints.length > 0 && activeIndex < checkpoints.length - 1
  const centerY = (index: number) => PAD_TOP + index * ROW_H
  const mainBottom = checkpoints.length === 0 ? PAD_TOP : centerY(checkpoints.length - 1)
  const branchYs = newAttempt.map((_, offset) => centerY(activeIndex + 1 + offset))
  const branchBottom = branchYs.length > 0 ? branchYs[branchYs.length - 1] : PAD_TOP
  const height = Math.max(mainBottom, forked ? branchBottom : PAD_TOP) + 34

  return (
    <section
      data-slot="rewind-branches"
      data-active-id={active}
      data-forked={forked || undefined}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ArrowCounterClockwise size={15} weight="light" aria-hidden className="shrink-0 text-brand" />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground tabular-nums uppercase">
          {checkpoints.length} CHECKPOINTS{forked ? " · FORKED" : ""}
        </p>
      </div>

      {checkpoints.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">No checkpoints recorded for this run yet.</p>
      ) : (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="group"
          aria-label={`${title}: ${checkpoints.length} checkpoints${forked ? `, rewound to ${checkpoints[activeIndex]?.label} with a new attempt branch` : ""}`}
          className="h-auto w-full"
        >
          {/* main lane */}
          {checkpoints.length > 1 ? (
            <>
              <line
                x1={MAIN_X}
                y1={centerY(0)}
                x2={MAIN_X}
                y2={centerY(activeIndex)}
                stroke="var(--muted-foreground)"
                strokeOpacity="0.75"
                strokeWidth="1.5"
              />
              {activeIndex < checkpoints.length - 1 ? (
                <line
                  x1={MAIN_X}
                  y1={centerY(activeIndex)}
                  x2={MAIN_X}
                  y2={centerY(checkpoints.length - 1)}
                  stroke="var(--muted-foreground)"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
              ) : null}
            </>
          ) : null}

          {/* fork + new attempt lane */}
          {forked && branchYs.length > 0 ? (
            <>
              <motion.path
                key={`fork-${active}`}
                d={`M ${MAIN_X} ${centerY(activeIndex)} C ${MAIN_X + 84} ${centerY(activeIndex)}, ${BRANCH_X - 84} ${branchYs[0]}, ${BRANCH_X} ${branchYs[0]}`}
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
              {branchYs.length > 1 ? (
                <motion.line
                  key={`lane-${active}`}
                  x1={BRANCH_X}
                  y1={branchYs[0]}
                  x2={BRANCH_X}
                  y2={branchYs[branchYs.length - 1]}
                  stroke="var(--brand)"
                  strokeWidth="2"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : 0.15 }}
                />
              ) : null}
              {branchYs.map((y, offset) => (
                <g
                  key={`${newAttempt[offset]}-${offset}`}
                  style={{ animationDelay: `${offset * 40}ms` }}
                  className="s02-reveal motion-reduce:animate-none"
                >
                  <circle cx={BRANCH_X} cy={y} r="10" fill="var(--card)" stroke="var(--brand)" strokeWidth="2" />
                  <circle cx={BRANCH_X} cy={y} r="3.5" fill="var(--brand)" />
                  <text
                    x={BRANCH_X + 20}
                    y={y + 1}
                    fontSize="13"
                    style={{ fill: "var(--foreground)", fontFamily: "var(--font-sans)" }}
                  >
                    {newAttempt[offset]}
                  </text>
                  <text
                    x={BRANCH_X + 20}
                    y={y + 18}
                    fontSize="9"
                    style={{
                      fill: "var(--brand)",
                      fontFamily: "var(--font-dotmatrix)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {branchLabel.toUpperCase()}
                  </text>
                </g>
              ))}
            </>
          ) : null}

          {/* main lane checkpoints */}
          {checkpoints.map((checkpoint, index) => {
            const isActive = index === activeIndex
            const isFuture = index > activeIndex
            const y = centerY(index)
            return (
              <g
                key={checkpoint.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Rewind to checkpoint ${checkpoint.label}`}
                data-state={isActive ? "active" : isFuture ? "future" : "past"}
                onClick={() => select(checkpoint.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    select(checkpoint.id)
                  }
                }}
                className={cn(
                  "group cursor-pointer outline-none transition-opacity duration-150 ease-[var(--ease-snappy)] hover:opacity-100 focus-visible:opacity-100 active:opacity-70 [&:focus-visible>circle:first-of-type]:stroke-2 [&:focus-visible>circle:first-of-type]:stroke-ring motion-reduce:transition-none",
                  isFuture && "opacity-[0.45]",
                )}
              >
                <circle cx={MAIN_X} cy={y} r="17" fill="transparent" />
                {isActive ? (
                  <circle cx={MAIN_X} cy={y} r="11" fill="none" stroke="var(--brand)" strokeWidth="1.5" className="s02-breathe" />
                ) : null}
                <circle
                  cx={MAIN_X}
                  cy={y}
                  r="6"
                  fill={isActive ? "var(--brand)" : isFuture ? "none" : "var(--foreground)"}
                  stroke={isFuture ? "var(--muted-foreground)" : "none"}
                  strokeDasharray={isFuture ? "3 2" : undefined}
                  strokeWidth="1.5"
                  className="transition-[fill,stroke] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                />
                <text
                  x={MAIN_X + 20}
                  y={y + 1}
                  fontSize="13"
                  className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                  style={{
                    fill: isActive ? "var(--foreground)" : isFuture ? "var(--muted-foreground)" : "var(--foreground)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {checkpoint.label}
                </text>
                {checkpoint.time ? (
                  <text
                    x={MAIN_X + 20}
                    y={y + 18}
                    fontSize="10"
                    style={{ fill: "var(--muted-foreground)", fontFamily: "var(--font-dotmatrix)" }}
                  >
                    {checkpoint.time}
                  </text>
                ) : null}
              </g>
            )
          })}
        </svg>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Branch legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="h-px w-5 bg-muted-foreground/75" /> MAIN
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="w-5 border-t border-dashed border-muted-foreground/60" /> ABANDONED FUTURE
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-brand">
          <span aria-hidden className="h-px w-5 bg-brand" /> NEW ATTEMPT
        </span>
      </div>

      {checkpoints.length > 0 ? (
        <p className="font-dotmatrix text-[0.65rem] tracking-widest tabular-nums uppercase">
          <span className="text-muted-foreground">{forked ? "REWOUND TO / " : "HEAD / "}</span>
          <span
            key={active}
            className={cn(
              "s02-pop-in inline-block transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none",
              forked ? "text-brand" : "text-foreground",
            )}
          >
            {forked ? checkpoints[activeIndex]?.label : checkpoints[checkpoints.length - 1]?.label}
          </span>
        </p>
      ) : null}
    </section>
  )
}

export { RewindBranches }
export type { RewindCheckpoint }
