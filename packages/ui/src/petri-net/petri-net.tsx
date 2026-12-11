import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { GraphIcon as Graph, PlayIcon as Play } from "@kumi/icons"

import { Button } from "../button/button"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

interface PetriPlace {
  id: string
  label: string
  tokens: number
}

interface PetriTransition {
  id: string
  label: string
  inputs: string[]
  outputs: string[]
  enabled?: boolean
}

const VIEW_WIDTH = 640
const PLACE_X = 72
const PLACE_R = 27
const BAR_X = 428
const BAR_W = 122
const BAR_H = 30
const ROW_H = 80
const PAD_TOP = 60

const DOT_OFFSETS: [number, number][] = [
  [0, 0],
  [-10, -8],
  [10, -8],
  [-10, 8],
  [10, 8],
  [0, -11],
  [0, 11],
  [-11, 0],
  [11, 0],
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* PetriNet — places hold tokens, transitions fire them onward. Firing is
   instant under reduced motion; otherwise one token dot travels the arc. */
function PetriNet({
  places,
  transitions,
  onFire,
  title = "Petri net",
  className,
}: {
  places: PetriPlace[]
  transitions: PetriTransition[]
  onFire?: (transitionId: string) => void
  title?: string
  className?: string
}) {
  const rawId = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const markerId = (kind: string) => `petri-net-${rawId}-${kind}`
  const reduceMotion = useReducedMotion()

  const signature = places.map((place) => `${place.id}:${place.tokens}`).join("|")
  const [tokens, setTokens] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(places.map((place) => [place.id, place.tokens])),
  )
  const [flight, setFlight] = React.useState<{
    key: number
    from: { x: number; y: number }
    mid: { x: number; y: number }
    to: { x: number; y: number }
  } | null>(null)
  const [lastFiredId, setLastFiredId] = React.useState<string | null>(null)
  const flightTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    setTokens(Object.fromEntries(places.map((place) => [place.id, place.tokens])))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  React.useEffect(() => () => window.clearTimeout(flightTimer.current), [])

  const placeIndex = new Map(places.map((place, index) => [place.id, index]))
  const placeY = (index: number) => PAD_TOP + index * ROW_H
  const transitionY = (index: number) => PAD_TOP + index * ROW_H
  const barCenterX = BAR_X + BAR_W / 2

  const tokenOf = (id: string) => tokens[id] ?? places.find((p) => p.id === id)?.tokens ?? 0

  function isEnabled(transition: PetriTransition) {
    if (transition.enabled !== undefined) return transition.enabled
    return (
      transition.inputs.length > 0 &&
      transition.inputs.every((id) => placeIndex.has(id) && tokenOf(id) >= 1)
    )
  }

  function fire(transition: PetriTransition) {
    if (!isEnabled(transition)) return
    const reduced = prefersReducedMotion()

    if (!reduced && transition.inputs[0] && transition.outputs[0]) {
      const fromIndex = placeIndex.get(transition.inputs[0])
      const toIndex = placeIndex.get(transition.outputs[0])
      const transitionIndex = transitions.findIndex((entry) => entry.id === transition.id)
      if (fromIndex !== undefined && toIndex !== undefined && transitionIndex >= 0) {
        window.clearTimeout(flightTimer.current)
        setFlight({
          key: Date.now(),
          from: { x: PLACE_X, y: placeY(fromIndex) },
          mid: { x: barCenterX, y: transitionY(transitionIndex) },
          to: { x: PLACE_X, y: placeY(toIndex) },
        })
        flightTimer.current = window.setTimeout(() => setFlight(null), 520)
      }
    }

    setTokens((current) => {
      const next = { ...current }
      for (const id of places.map((place) => place.id)) {
        next[id] = current[id] ?? 0
      }
      for (const id of transition.inputs) next[id] = Math.max(0, (next[id] ?? 0) - 1)
      for (const id of transition.outputs) next[id] = (next[id] ?? 0) + 1
      return next
    })
    setLastFiredId(transition.id)
    onFire?.(transition.id)
  }

  const rows = Math.max(places.length, transitions.length, 1)
  const height = PAD_TOP + rows * ROW_H + 8
  const enabledCount = transitions.filter(isEnabled).length

  return (
    <section
      data-slot="petri-net"
      data-last-fired={lastFiredId ?? undefined}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Graph size={15} weight="light" aria-hidden className="shrink-0 text-brand" />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground tabular-nums uppercase">
          {places.length} PLACES · {transitions.length} TRANSITIONS · {enabledCount} ENABLED
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {lastFiredId
          ? `Fired ${transitions.find((transition) => transition.id === lastFiredId)?.label ?? lastFiredId}`
          : ""}
      </p>

      {places.length === 0 || transitions.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          A Petri net needs at least one place and one transition.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="group"
          aria-label={`${title}: ${places.length} places, ${transitions.length} transitions, ${enabledCount} enabled`}
          className="h-auto w-full"
        >
          <title>{title}</title>
          <defs>
            <marker id={markerId("muted")} markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0,0 L9,4.5 L0,9 z" style={{ fill: "var(--muted-foreground)" }} />
            </marker>
            <marker id={markerId("brand")} markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M0,0 L9,4.5 L0,9 z" style={{ fill: "var(--brand)" }} />
            </marker>
          </defs>

          <text x={PLACE_X} y={18} textAnchor="middle" fontSize="10" style={{ fill: "var(--muted-foreground)", fontFamily: "var(--font-dotmatrix)", letterSpacing: "0.08em" }}>
            PLACES
          </text>
          <text x={barCenterX} y={18} textAnchor="middle" fontSize="10" style={{ fill: "var(--muted-foreground)", fontFamily: "var(--font-dotmatrix)", letterSpacing: "0.08em" }}>
            TRANSITIONS
          </text>

          {transitions.map((transition, transitionIndex) => {
            const ty = transitionY(transitionIndex)
            const midX = (PLACE_X + PLACE_R + BAR_X) / 2
            return (
              <g key={transition.id} className="s02-list-in">
                {transition.inputs.map((inputId) => {
                  const index = placeIndex.get(inputId)
                  if (index === undefined) return null
                  const py = placeY(index)
                  return (
                    <path
                      key={`in-${inputId}`}
                      d={`M ${PLACE_X + PLACE_R} ${py} C ${midX} ${py}, ${midX} ${ty}, ${BAR_X} ${ty}`}
                      fill="none"
                      stroke="var(--muted-foreground)"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                      markerEnd={`url(#${markerId("muted")})`}
                    />
                  )
                })}
                {transition.outputs.map((outputId) => {
                  const index = placeIndex.get(outputId)
                  if (index === undefined) return null
                  const py = placeY(index)
                  return (
                    <path
                      key={`out-${outputId}`}
                      d={`M ${BAR_X} ${ty} C ${midX} ${ty}, ${midX} ${py}, ${PLACE_X + PLACE_R} ${py}`}
                      fill="none"
                      stroke="var(--brand)"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                      markerEnd={`url(#${markerId("brand")})`}
                    />
                  )
                })}
              </g>
            )
          })}

          {places.map((place, index) => {
            const count = tokenOf(place.id)
            const y = placeY(index)
            return (
              <g key={place.id} data-place={place.id}>
                <circle
                  cx={PLACE_X}
                  cy={y}
                  r={PLACE_R}
                  strokeDasharray={count > 0 ? undefined : "5 4"}
                  strokeWidth="1.5"
                  className="transition-[fill,stroke] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  style={{
                    fill: count > 0 ? "var(--muted)" : "none",
                    stroke: count > 0 ? "none" : "var(--muted-foreground)",
                    strokeOpacity: count > 0 ? undefined : 0.5,
                  }}
                />
                {DOT_OFFSETS.slice(0, Math.min(count, DOT_OFFSETS.length)).map(([dx, dy], dot) => (
                  <motion.circle
                    key={dot}
                    cx={PLACE_X + dx}
                    cy={y + dy}
                    fill="var(--foreground)"
                    initial={reduceMotion ? false : { r: 0, opacity: 0 }}
                    animate={{ r: 3.5, opacity: 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                  />
                ))}
                {count > DOT_OFFSETS.length ? (
                  <text x={PLACE_X} y={y + PLACE_R + 16} textAnchor="middle" fontSize="10" style={{ fill: "var(--muted-foreground)", fontFamily: "var(--font-dotmatrix)" }}>
                    +{count - DOT_OFFSETS.length}
                  </text>
                ) : null}
                <text x={PLACE_X + PLACE_R + 14} y={y + 1} fontSize="13" style={{ fill: "var(--foreground)", fontFamily: "var(--font-sans)" }}>
                  {place.label}
                </text>
                <text x={PLACE_X + PLACE_R + 14} y={y + 18} fontSize="10" style={{ fill: "var(--muted-foreground)", fontFamily: "var(--font-dotmatrix)", letterSpacing: "0.06em" }}>
                  {count} TOKEN{count === 1 ? "" : "S"}
                </text>
              </g>
            )
          })}

          {transitions.map((transition, index) => {
            const enabled = isEnabled(transition)
            const y = transitionY(index)
            return (
              <g
                key={transition.id}
                data-transition={transition.id}
                data-enabled={enabled || undefined}
                role={enabled ? "button" : undefined}
                tabIndex={enabled ? 0 : undefined}
                aria-label={enabled ? `Fire transition ${transition.label}` : undefined}
                onClick={enabled ? () => fire(transition) : undefined}
                onKeyDown={
                  enabled
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          fire(transition)
                        }
                      }
                    : undefined
                }
                className={enabled ? "cursor-pointer rounded-lg outline-none transition-opacity duration-150 ease-[var(--ease-snappy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:opacity-80 motion-reduce:transition-none" : undefined}
              >
                <rect x={BAR_X - 8} y={y - BAR_H / 2 - 8} width={BAR_W + 16} height={BAR_H + 16} fill="transparent" />
                <text x={barCenterX} y={y - BAR_H / 2 - 12} textAnchor="middle" fontSize="13" style={{ fill: enabled ? "var(--foreground)" : "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}>
                  {transition.label}
                </text>
                <rect
                  x={BAR_X}
                  y={y - BAR_H / 2}
                  width={BAR_W}
                  height={BAR_H}
                  rx="7"
                  className="transition-[fill] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  style={{ fill: enabled ? "var(--brand)" : "var(--muted)" }}
                />
                <text
                  x={barCenterX}
                  y={y + 4}
                  textAnchor="middle"
                  fontSize="10"
                  style={{
                    fill: enabled ? "var(--brand-foreground)" : "var(--muted-foreground)",
                    fontFamily: "var(--font-dotmatrix)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {enabled ? "FIRE" : "WAITING"}
                </text>
              </g>
            )
          })}

          {flight ? (
            <motion.circle
              key={flight.key}
              r="5"
              fill="var(--brand)"
              initial={{ cx: flight.from.x, cy: flight.from.y, opacity: 1 }}
              animate={{
                cx: [flight.from.x, flight.mid.x, flight.to.x],
                cy: [flight.from.y, flight.mid.y, flight.to.y],
                opacity: [1, 1, 0.35],
              }}
              transition={{ ...easeSmooth, duration: 0.45 }}
            />
          ) : null}
        </svg>
      )}

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Fire a transition">
        {transitions.map((transition) => {
          const enabled = isEnabled(transition)
          return (
            <Button
              key={transition.id}
              size="xs"
              variant={enabled ? "default" : "secondary"}
              disabled={!enabled}
              onClick={() => fire(transition)}
              className="gap-1.5 max-sm:min-h-11"
            >
              <Play size={12} weight="light" aria-hidden />
              Fire {transition.label}
            </Button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Petri net legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-brand" /> ENABLED TRANSITION
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="h-px w-5 bg-muted-foreground/70" /> INPUT ARC
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-brand">
          <span aria-hidden className="h-px w-5 bg-brand" /> OUTPUT ARC
        </span>
      </div>
    </section>
  )
}

export { PetriNet }
export type { PetriPlace, PetriTransition }
