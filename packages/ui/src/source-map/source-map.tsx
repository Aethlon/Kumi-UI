import * as React from "react"
import {
  BookOpenIcon as BookOpen,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface SourceMapField {
  id: string
  label: string
  value: string | null
  snippet?: string
}

function SourceMap({
  documentTitle = "Source document",
  documentBody,
  fields,
  title = "Source provenance",
  subtitle,
  showTelemetry = true,
  className,
}: {
  documentTitle?: string
  documentBody: string
  fields: SourceMapField[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [activeId, setActiveId] = React.useState(fields[0]?.id ?? "")
  const activeIdx = Math.max(0, fields.findIndex((f) => f.id === activeId))
  const active = fields[activeIdx]

  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})
  const markRef = React.useRef<HTMLElement | null>(null)
  const [connector, setConnector] = React.useState<{
    x1: number
    y1: number
    x2: number
    y2: number
    w: number
    h: number
  } | null>(null)

  const measureConnector = React.useCallback(() => {
    const container = containerRef.current
    const btn = active ? buttonRefs.current[active.id] : null
    const mark = markRef.current
    if (!container || !btn || !mark) {
      setConnector(null)
      return
    }
    const cr = container.getBoundingClientRect()
    const br = btn.getBoundingClientRect()
    const mr = mark.getBoundingClientRect()
    if (cr.width <= 0 || cr.height <= 0 || mr.width <= 0) {
      setConnector(null)
      return
    }
    setConnector({
      x1: br.right - cr.left,
      y1: br.top - cr.top + br.height / 2,
      x2: mr.left - cr.left,
      y2: mr.top - cr.top + mr.height / 2,
      w: cr.width,
      h: cr.height,
    })
  }, [active])

  React.useEffect(() => {
    const raf = window.requestAnimationFrame(measureConnector)
    window.addEventListener("resize", measureConnector)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener("resize", measureConnector)
    }
  }, [measureConnector])

  const highlighted = React.useMemo(() => {
    const snippet = active?.snippet
    if (!snippet) return documentBody
    const idx = documentBody.indexOf(snippet)
    if (idx < 0) return documentBody
    return (
      <>
        {documentBody.slice(0, idx)}
        <mark
          ref={markRef}
          className="rounded-[3px] bg-foreground px-1 py-0.5 text-background"
        >
          {snippet}
        </mark>
        {documentBody.slice(idx + snippet.length)}
      </>
    )
  }, [active?.snippet, documentBody])

  const groundedCount = fields.filter((f) => f.value !== null && Boolean(f.snippet)).length
  const missingCount = fields.filter((f) => f.value === null).length

  function stepField(delta: number) {
    if (fields.length < 2) return
    const next = (activeIdx + delta + fields.length) % fields.length
    setActiveId(fields[next].id)
  }

  return (
    <AgentSurface
      data-slot="source-map"
      aria-label={title}
      className={cn("max-w-3xl", className)}
    >
      <AgentSurfaceHeader
        icon={<BookOpen size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? documentTitle}
        right={
          <div className="flex items-center gap-1">
            <AgentStatusPill
              status={missingCount > 0 ? "waiting" : "done"}
              label={`${groundedCount}/${fields.length} Cited`}
            />
            {fields.length > 1 ? (
              <>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Previous extracted field"
                  onClick={() => stepField(-1)}
                >
                  <CaretLeft size={12} weight="light" />
                </Button>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Next extracted field"
                  onClick={() => stepField(1)}
                >
                  <CaretRight size={12} weight="light" />
                </Button>
              </>
            ) : null}
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Fields", value: fields.length },
            { label: "Grounded", value: groundedCount },
            { label: "Missing", value: missingCount },
            { label: "Inspecting", value: active?.label ?? "—" },
          ]}
        />
      ) : null}

      <div ref={containerRef} className="relative grid gap-4 md:grid-cols-2">
        {connector ? (
          <svg
            aria-hidden
            viewBox={`0 0 ${connector.w} ${connector.h}`}
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
          >
            <path
              d={`M ${connector.x1} ${connector.y1} C ${connector.x1 + 28} ${connector.y1}, ${connector.x2 - 28} ${connector.y2}, ${connector.x2} ${connector.y2}`}
              fill="none"
              stroke="var(--foreground)"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <circle cx={connector.x1} cy={connector.y1} r="3" fill="var(--foreground)" />
            <circle cx={connector.x2} cy={connector.y2} r="3" fill="var(--foreground)" />
          </svg>
        ) : null}

        <div className="grid content-start gap-1.5">
          <p className="text-micro mb-0.5">Extracted schema</p>
          {fields.map((field) => {
            const selected = field.id === activeId
            const missing = field.value === null
            return (
              <button
                key={field.id}
                ref={(el) => {
                  buttonRefs.current[field.id] = el
                }}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(field.id)}
                className={cn(
                  "flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
                  selected
                    ? "bg-muted/85 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/50 focus-visible:bg-muted/60",
                )}
              >
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                  {field.label}
                </span>
                <span
                  className={cn(
                    "truncate",
                    missing ? "font-dotmatrix text-muted-foreground/75" : "text-foreground",
                  )}
                >
                  {field.value ?? "Not in input"}
                </span>
              </button>
            )
          })}
        </div>

        <div className="rounded-xl bg-muted/35 p-3.5">
          <div className="flex items-center justify-between gap-2 border-b border-border/25 pb-2">
            <p className="text-micro">{documentTitle}</p>
            <span className="font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
              {active?.snippet ? "Span matched" : "No citation span"}
            </span>
          </div>
          <p
            key={active?.id ?? "none"}
            className="mt-2.5 text-xs leading-relaxed text-muted-foreground animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
          >
            {highlighted}
          </p>
        </div>
      </div>
    </AgentSurface>
  )
}

export { SourceMap }
export type { SourceMapField }
