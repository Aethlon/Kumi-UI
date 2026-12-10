import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

interface AgentCursor {
  name: string
  /** CSS color for the pointer chip; defaults cycle through reactive tones. */
  color?: string
  /** Scattered position as a percentage of the document (0–100). */
  x?: number
  y?: number
  line?: number
  charOffset?: number
  comment?: string
}

interface CursorPoint {
  x: number
  y: number
}

/* Identity hues per cursor: violet, sky, emerald. The name is always printed
   beside the hue, so color is never the only carrier. */
const TONE_CHIP = [
  "bg-rx-violet/15 text-rx-violet ring-1 ring-rx-violet/30",
  "bg-rx-sky/15 text-rx-sky ring-1 ring-rx-sky/30",
  "bg-rx-emerald/15 text-rx-emerald ring-1 ring-rx-emerald/30",
] as const
const TONE_BAR = ["bg-rx-violet", "bg-rx-sky", "bg-rx-emerald"] as const
const TONE_TAIL = ["bg-rx-violet/60", "bg-rx-sky/60", "bg-rx-emerald/60"] as const

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function basePoint(cursor: AgentCursor, index: number): CursorPoint {
  const fallbackX = 12 + ((index * 29) % 64)
  const fallbackY = 16 + ((index * 23) % 58)
  return {
    x: clamp(cursor.x ?? fallbackX, 3, 84),
    y: clamp(cursor.y ?? fallbackY, 4, 92),
  }
}

function wander(base: CursorPoint): CursorPoint {
  return {
    x: clamp(base.x + (Math.random() * 8 - 4), 3, 88),
    y: clamp(base.y + (Math.random() * 6 - 3), 4, 92),
  }
}

function AgentCursors({
  text,
  cursors,
  title = "Document",
  className,
}: {
  text: string
  cursors: AgentCursor[]
  title?: string
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const tooltipId = React.useId()
  const [openIndex, setOpenIndex] = React.useState<number | null>(null)
  const [points, setPoints] = React.useState<CursorPoint[]>(() =>
    cursors.map((cursor, index) => basePoint(cursor, index)),
  )
  const currentRef = React.useRef<CursorPoint[]>(
    cursors.map((cursor, index) => basePoint(cursor, index)),
  )
  const targetRef = React.useRef<CursorPoint[]>(
    cursors.map((cursor, index) => basePoint(cursor, index)),
  )

  const routeKey = cursors
    .map((c) => `${c.name}:${c.x ?? ""}:${c.y ?? ""}`)
    .join("|")

  React.useEffect(() => {
    const bases = cursors.map((cursor, index) => basePoint(cursor, index))
    currentRef.current = bases
    targetRef.current = bases.map((base) => wander(base))
    setPoints(bases)
    setOpenIndex(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey])

  React.useEffect(() => {
    if (reduceMotion) return
    let frame = 0
    const tick = () => {
      const next = currentRef.current.map((point, index) => {
        const base =
          currentRef.current[index] ??
          basePoint(cursors[index] ?? { name: "" }, index)
        let target = targetRef.current[index] ?? base
        if (Math.abs(target.x - point.x) < 0.15 && Math.abs(target.y - point.y) < 0.15) {
          target = wander(basePoint(cursors[index] ?? { name: "" }, index))
          targetRef.current[index] = target
        }
        return {
          x: point.x + (target.x - point.x) * 0.04,
          y: point.y + (target.y - point.y) * 0.04,
        }
      })
      currentRef.current = next
      setPoints(next)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, routeKey])

  const paragraphs = text.split(/\n{2,}/).filter(Boolean)

  return (
    <div
      data-slot="agent-cursors"
      className={cn(
        "flex w-full min-w-0 flex-col rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {cursors.length} EDITING
        </p>
      </div>

      <div className="relative mt-3">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="mb-3 text-sm leading-relaxed font-normal text-foreground last:mb-0"
          >
            {paragraph}
          </p>
        ))}

        <div className="pointer-events-none absolute inset-0">
          {cursors.map((cursor, index) => {
            const point = points[index] ?? basePoint(cursor, index)
            const flip = point.x > 62
            const open = openIndex === index
            const labelStyle = cursor.color
              ? { backgroundColor: cursor.color, color: "var(--background)" }
              : undefined
            const barStyle = cursor.color
              ? { backgroundColor: cursor.color }
              : undefined
            const describedBy = cursor.comment ? `${tooltipId}-${index}` : undefined

            return (
              <div
                key={`${cursor.name}-${index}`}
                data-slot="agent-cursor"
                data-open={open || undefined}
                className="group pointer-events-auto absolute z-10"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <button
                  type="button"
                  aria-label={
                    cursor.comment
                      ? `${cursor.name}: ${cursor.comment}`
                      : `${cursor.name} is editing here`
                  }
                  aria-expanded={cursor.comment ? open : undefined}
                  aria-describedby={describedBy}
                  onClick={() =>
                    cursor.comment
                      ? setOpenIndex((current) => (current === index ? null : index))
                      : undefined
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setOpenIndex(null)
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                      setOpenIndex(null)
                    }
                  }}
                  className="relative -m-3 flex items-start rounded-md p-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className={cn("relative flex items-start", flip && "flex-row-reverse")}>
                    <span
                      aria-hidden
                      className={cn(
                        "s02-breathe h-5 w-[2px] shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                        !cursor.color && TONE_BAR[index % TONE_BAR.length],
                      )}
                      style={barStyle}
                    />
                    <span
                      className={cn(
                        "relative -mt-1 inline-flex max-w-[8rem] items-center truncate rounded-md px-2 py-0.5 font-dotmatrix text-[0.62rem] font-normal whitespace-nowrap transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:-translate-y-px group-focus-within:-translate-y-px motion-reduce:transition-none",
                        flip ? "mr-0.5" : "ml-0.5",
                        TONE_CHIP[index % TONE_CHIP.length],
                      )}
                      style={labelStyle}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -bottom-0.5 size-1.5 rotate-45",
                          flip ? "right-0.5" : "left-0.5",
                          TONE_TAIL[index % TONE_TAIL.length],
                        )}
                        style={barStyle}
                      />
                      {cursor.name}
                    </span>
                  </span>
                </button>

                {cursor.comment ? (
                  <span
                    id={`${tooltipId}-${index}`}
                    role="tooltip"
                    data-open={open || undefined}
                    className={cn(
                      "pointer-events-none invisible absolute bottom-full z-20 mb-2 w-48 max-w-[calc(100vw-2rem)] rounded-xl bg-popover p-2.5 text-left opacity-0 shadow-[var(--shadow-modal)] transition-[opacity,transform,visibility] duration-[var(--duration-tooltip-out)] ease-[var(--ease-exit)] scale-95",
                      flip ? "right-0 origin-bottom-right" : "left-0 origin-bottom-left",
                      "group-hover:visible group-hover:scale-100 group-hover:opacity-100 group-hover:duration-[var(--duration-tooltip-in)] group-hover:ease-[var(--ease-smooth)]",
                      "group-focus-within:visible group-focus-within:scale-100 group-focus-within:opacity-100 group-focus-within:duration-[var(--duration-tooltip-in)] group-focus-within:ease-[var(--ease-smooth)]",
                      "data-[open=true]:visible data-[open=true]:scale-100 data-[open=true]:opacity-100 data-[open=true]:duration-[var(--duration-tooltip-in)] data-[open=true]:ease-[var(--ease-smooth)]",
                    )}
                  >
                    <span className="block text-xs font-normal text-foreground">
                      {cursor.name}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed font-normal text-muted-foreground">
                      {cursor.comment}
                    </span>
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { AgentCursors }
export type { AgentCursor }
