import * as React from "react"
import { ArrowSquareOut } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

interface CitedSource {
  title: string
  host: string
  snippet: string
  url?: string
}

function CitedAnswer({
  text,
  sources,
  sourcesLabel = "Sources",
  className,
}: {
  text: string
  sources: CitedSource[]
  sourcesLabel?: string
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null)
  const sourceRefs = React.useRef<(HTMLDivElement | null)[]>([])

  function activate(index: number) {
    setActiveIndex(index)
  }

  function select(index: number) {
    setActiveIndex(index)
    setExpandedIndex(index)
    const element = sourceRefs.current[index]
    element?.scrollIntoView?.({ behavior: "smooth", block: "nearest" })
  }

  const parts = text.split(/(\[\d+\])/g)

  return (
    <div
      data-slot="cited-answer"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <p className="text-sm font-normal whitespace-pre-wrap text-foreground">
        {parts.map((part, partIndex) => {
          const match = /^\[(\d+)\]$/.exec(part)
          if (!match) return <React.Fragment key={partIndex}>{part}</React.Fragment>

          const n = Number(match[1])
          const sourceIndex = n - 1
          const exists = sourceIndex >= 0 && sourceIndex < sources.length
          if (!exists) {
            return (
              <span key={partIndex} className="font-dotmatrix text-xs text-muted-foreground">
                {part}
              </span>
            )
          }

          const active = activeIndex === sourceIndex
          return (
            <button
              key={partIndex}
              type="button"
              data-slot="cited-answer-marker"
              aria-label={`Source ${n}: ${sources[sourceIndex].title}`}
              onMouseEnter={() => activate(sourceIndex)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => activate(sourceIndex)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => select(sourceIndex)}
              className={cn(
                "mx-0.5 inline-flex translate-y-[-1px] items-center rounded-md px-1.5 py-0.5 align-baseline font-dotmatrix text-[0.65rem] outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/60",
                active
                  ? "bg-brand/20 text-brand"
                  : "bg-brand/10 text-brand hover:bg-brand/20",
              )}
            >
              {n}
            </button>
          )
        })}
      </p>

      {sources.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-micro">
            {sourcesLabel}{" "}
            <span className="tabular-nums">{sources.length}</span>
          </p>
          <div className="flex flex-col gap-2">
            {sources.map((source, index) => {
              const active = activeIndex === index
              const expanded = expandedIndex === index
              return (
                <div
                  key={`${source.title}-${index}`}
                  ref={(element) => {
                    sourceRefs.current[index] = element
                  }}
                  data-slot="cited-answer-source"
                  data-active={active || undefined}
                  onMouseEnter={() => activate(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl bg-muted/40 p-3 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70",
                    active && "bg-muted/70 ring-2 ring-brand/40",
                  )}
                >
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background font-dotmatrix text-xs text-foreground"
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                        {source.title}
                      </span>
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open source ${index + 1}: ${source.title}`}
                          className="shrink-0 rounded-md p-0.5 text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
                        >
                          <ArrowSquareOut size={14} weight="light" />
                        </a>
                      ) : null}
                    </span>
                    <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {source.host}
                    </span>
                    <span
                      className={cn(
                        "mt-1 block text-xs font-normal text-muted-foreground",
                        expanded ? undefined : "line-clamp-2",
                      )}
                    >
                      {source.snippet}
                    </span>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { CitedAnswer }
export type { CitedSource }
