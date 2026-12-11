import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { CheckIcon as Check } from "@kumi/icons"

import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AutonomyValue = "careful" | "balanced" | "hands-off"

interface AutonomyStep {
  /** Stable id reported through onValueChange (defaults to careful/balanced/hands-off). */
  id?: string
  label: string
  /** Actions that run on their own at this stop. */
  autonomous: string[]
  /** Actions the agent asks about first at this stop. */
  ask: string[]
}

const DEFAULT_STEPS: AutonomyStep[] = [
  {
    id: "careful",
    label: "Careful",
    autonomous: ["Read files and search", "Draft a reply"],
    ask: [
      "Edit code",
      "Run tests",
      "Run shell commands",
      "Install packages",
      "Spend toward budget",
      "Deploy to production",
      "Delete files",
    ],
  },
  {
    id: "balanced",
    label: "Balanced",
    autonomous: ["Read files and search", "Draft a reply", "Edit code", "Run tests"],
    ask: [
      "Run shell commands",
      "Install packages",
      "Spend toward budget",
      "Deploy to production",
      "Delete files",
    ],
  },
  {
    id: "hands-off",
    label: "Hands-off",
    autonomous: [
      "Read files and search",
      "Draft a reply",
      "Edit code",
      "Run tests",
      "Run shell commands",
      "Install packages",
      "Spend toward budget",
      "Deploy to production",
    ],
    ask: ["Delete files"],
  },
]

const itemTransition = { ...easeSmooth, duration: 0.35 }

function stepId(step: AutonomyStep, index: number) {
  return step.id ?? step.label.toLowerCase().replace(/\s+/g, "-") ?? String(index)
}

function resolveIndex(value: string | number | undefined, steps: AutonomyStep[]) {
  if (!steps.length) return 0
  const middle = Math.floor(steps.length / 2)
  if (value === undefined) return middle
  if (typeof value === "number") {
    return Math.min(steps.length - 1, Math.max(0, Math.round(value)))
  }
  const byId = steps.findIndex((step, index) => stepId(step, index) === value)
  if (byId >= 0) return byId
  const byLabel = steps.findIndex((step) => step.label.toLowerCase() === value.toLowerCase())
  return byLabel >= 0 ? byLabel : middle
}

function tickPoint(fraction: number, radius: number) {
  const theta = Math.PI * (1 - fraction)
  return {
    x: 100 + radius * Math.cos(theta),
    y: 100 - radius * Math.sin(theta),
  }
}

function ActionList({
  heading,
  items,
  autonomous,
  reduceMotion,
}: {
  heading: string
  items: string[]
  autonomous: boolean
  reduceMotion: boolean | null
}) {
  return (
    <section aria-label={heading} className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            autonomous ? "bg-brand" : "bg-rx-amber",
          )}
        />
        <p className="text-micro">{heading}</p>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{items.length}</span>
      </div>
      {items.length ? (
        <ul className="flex flex-col gap-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item) => (
              <motion.li
                key={item}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={itemTransition}
                className="flex items-center gap-2 rounded-lg bg-muted/40 px-3 py-2"
              >
                {autonomous ? (
                  <Check size={14} weight="light" aria-hidden className="shrink-0 text-brand" />
                ) : (
                  <span
                    aria-hidden
                    className="mx-1 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                  />
                )}
                <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                  {item}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2 text-sm font-normal text-muted-foreground">
          {autonomous ? "Nothing runs on its own." : "Everything runs on its own."}
        </p>
      )}
    </section>
  )
}

interface AutonomyDialProps {
  /** Custom stops; defaults to Careful / Balanced / Hands-off. */
  steps?: AutonomyStep[]
  /** Controlled stop: an index, a step id ("careful" | "balanced" | "hands-off"), or a label. */
  value?: AutonomyValue | number | string
  /** Uncontrolled initial stop. Defaults to the middle stop. */
  defaultValue?: AutonomyValue | number | string
  onValueChange?(value: string, index: number): void
  className?: string
}

function AutonomyDial({ steps = DEFAULT_STEPS, value, defaultValue, onValueChange, className }: AutonomyDialProps) {
  const reduceMotion = useReducedMotion()
  const [internal, setInternal] = React.useState(() => resolveIndex(defaultValue, steps))
  const radioRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  const index = value !== undefined ? resolveIndex(value, steps) : Math.min(internal, Math.max(steps.length - 1, 0))
  const current = steps[index]
  const fraction = steps.length > 1 ? index / (steps.length - 1) : 0.5
  const arcLength = Math.PI * 90

  function select(next: number) {
    const clamped = Math.min(steps.length - 1, Math.max(0, next))
    if (value === undefined) setInternal(clamped)
    const step = steps[clamped]
    if (step) onValueChange?.(stepId(step, clamped), clamped)
  }

  function handleKeyDown(event: React.KeyboardEvent, radioIndex: number) {
    let next: number | null = null
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (radioIndex + 1) % steps.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (radioIndex - 1 + steps.length) % steps.length
    } else if (event.key === "Home") {
      next = 0
    } else if (event.key === "End") {
      next = steps.length - 1
    }
    if (next === null) return
    event.preventDefault()
    select(next)
    radioRefs.current[next]?.focus()
  }

  return (
    <div
      data-slot="autonomy-dial"
      data-value={current ? stepId(current, index) : undefined}
      className={cn(
        "flex w-full flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Autonomy level</p>
        <p key={index} className="s02-pop-in font-dotmatrix text-xs text-muted-foreground">
          STOP {steps.length ? index + 1 : 0}/{steps.length}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-56">
        <svg viewBox="0 0 200 112" className="w-full" aria-hidden>
          <path
            d="M 10 100 A 90 90 0 0 1 190 100"
            fill="none"
            stroke="var(--muted)"
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d="M 10 100 A 90 90 0 0 1 190 100"
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={arcLength * (1 - fraction)}
            style={
              reduceMotion
                ? undefined
                : { transition: "stroke-dashoffset var(--duration-layout) var(--ease-smooth)" }
            }
          />
          {steps.map((step, stopIndex) => {
            const stopFraction = steps.length > 1 ? stopIndex / (steps.length - 1) : 0.5
            const outer = tickPoint(stopFraction, 72)
            const inner = tickPoint(stopFraction, 80)
            return (
              <line
                key={stepId(step, stopIndex)}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={stopIndex === index ? "var(--brand)" : "var(--muted-foreground)"}
                strokeWidth={2}
                strokeLinecap="round"
                className="transition-[stroke] duration-200 ease-[var(--ease-snappy)]"
              />
            )
          })}
          <g
            style={
              {
                transform: `rotate(${fraction * 180}deg)`,
                transformOrigin: "100px 100px",
                transformBox: "view-box",
                transition: reduceMotion
                  ? undefined
                  : "transform var(--duration-layout) var(--ease-smooth)",
              } as React.CSSProperties
            }
          >
            <line
              x1={100}
              y1={100}
              x2={60}
              y2={100}
              stroke="var(--foreground)"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </g>
          <circle cx={100} cy={100} r={5} fill="var(--foreground)" />
        </svg>
      </div>

      <div role="radiogroup" aria-label="Autonomy level" className="flex items-start justify-between gap-2 px-1">
        {steps.map((step, stopIndex) => {
          const active = stopIndex === index
          return (
            <button
              key={stepId(step, stopIndex)}
              ref={(element) => {
                radioRefs.current[stopIndex] = element
              }}
              type="button"
              role="radio"
              aria-checked={active}
              data-active={active || undefined}
              tabIndex={active ? 0 : -1}
              onClick={() => select(stopIndex)}
              onKeyDown={(event) => handleKeyDown(event, stopIndex)}
              className={cn(
                "flex min-h-11 flex-col items-center gap-1.5 rounded-lg px-2 py-1.5 outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 active:scale-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-0",
                stopIndex === 0 && "items-start text-left",
                stopIndex === steps.length - 1 && "items-end text-right",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
                  active ? "scale-125 bg-brand" : "bg-muted-foreground/50",
                )}
              />
              <span
                className={cn(
                  "text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
            </button>
          )
        })}
      </div>

      {current ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <ActionList
            heading="Runs on its own"
            items={current.autonomous}
            autonomous
            reduceMotion={reduceMotion}
          />
          <ActionList
            heading="Asks you first"
            items={current.ask}
            autonomous={false}
            reduceMotion={reduceMotion}
          />
        </div>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No autonomy stops configured.</p>
      )}
    </div>
  )
}

export { AutonomyDial }
export type { AutonomyStep, AutonomyValue }
