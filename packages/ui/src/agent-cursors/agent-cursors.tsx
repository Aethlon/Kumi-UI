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

const TONE_CLASSES = [
  "bg-foreground text-background",
  "bg-muted text-foreground ring-1 ring-border/60",
] as const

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
        "flex w-full flex-col rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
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

        <div aria-hidden className="pointer-events-none absolute inset-0">
          {cursors.map((cursor, index) => {
            const point = points[index] ?? basePoint(cursor, index)
            const toneClass = TONE_CLASSES[index % TONE_CLASSES.length]
            const labelStyle = cursor.color
              ? { backgroundColor: cursor.color, color: "var(--background)" }
              : undefined
            const barStyle = cursor.color
              ? { backgroundColor: cursor.color }
              : undefined
            void toneClass
            return (
              <div
                key={`${cursor.name}-${index}`}
                data-slot="agent-cursor"
                className="group pointer-events-auto absolute z-10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                tabIndex={0}
                role="note"
                aria-label={
                  cursor.comment
                    ? `${cursor.name}: ${cursor.comment}`
                    : `${cursor.name} is editing here`
                }
              >
                <span className="relative flex items-start">
                  <span
                    aria-hidden
                    className="h-5 w-[2px] shrink-0 rounded-full bg-foreground"
                    style={barStyle}
                  />
                  <span
                    className={cn(
                      "relative ml-0.5 -mt-1 inline-flex items-center rounded-md px-2 py-0.5 font-dotmatrix text-[0.62rem] font-normal whitespace-nowrap transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:-translate-y-px",
                      index % 2 === 0
                        ? "bg-foreground text-background"
                        : "bg-muted text-foreground ring-1 ring-border/60",
                    )}
                    style={labelStyle}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -bottom-0.5 left-0.5 size-1.5 rotate-45",
                        index % 2 === 0 ? "bg-foreground" : "bg-muted",
                      )}
                      style={barStyle}
                    />
                    {cursor.name}
                  </span>
                </span>
                {cursor.comment ? (
                  <span
                    role="tooltip"
                    className="invisible absolute bottom-full left-0 z-20 mb-2 w-48 rounded-xl bg-popover p-2.5 opacity-0 shadow-[var(--shadow-modal)] transition-[opacity,transform,visibility] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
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
