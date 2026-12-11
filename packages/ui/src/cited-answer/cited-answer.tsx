import * as React from "react"
import { ArrowSquareOutIcon as ArrowSquareOut } from "@kumi/icons"

import { cn } from "@kumi/utils"

interface CitedSource {
  title: string
  host: string
  snippet: string
  url?: string
}

const SOURCE_ACCENTS = [
  {
    badge: "bg-rx-sky/15 text-rx-sky border-rx-sky/30",
    badgeActive: "bg-rx-sky text-background border-rx-sky",
    sentenceHighlight: "bg-rx-sky/15 text-foreground shadow-[inset_0_-1.5px_0_var(--rx-sky)]",
    cardRing: "ring-1 ring-rx-sky/50 bg-rx-sky/[0.06]",
    numTile: "bg-rx-sky/15 text-rx-sky",
  },
  {
    badge: "bg-rx-emerald/15 text-rx-emerald border-rx-emerald/30",
    badgeActive: "bg-rx-emerald text-background border-rx-emerald",
    sentenceHighlight: "bg-rx-emerald/15 text-foreground shadow-[inset_0_-1.5px_0_var(--rx-emerald)]",
    cardRing: "ring-1 ring-rx-emerald/50 bg-rx-emerald/[0.06]",
    numTile: "bg-rx-emerald/15 text-rx-emerald",
  },
  {
    badge: "bg-rx-amber/15 text-rx-amber border-rx-amber/30",
    badgeActive: "bg-rx-amber text-background border-rx-amber",
    sentenceHighlight: "bg-rx-amber/15 text-foreground shadow-[inset_0_-1.5px_0_var(--rx-amber)]",
    cardRing: "ring-1 ring-rx-amber/50 bg-rx-amber/[0.06]",
    numTile: "bg-rx-amber/15 text-rx-amber",
  },
  {
    badge: "bg-rx-violet/15 text-rx-violet border-rx-violet/30",
    badgeActive: "bg-rx-violet text-background border-rx-violet",
    sentenceHighlight: "bg-rx-violet/15 text-foreground shadow-[inset_0_-1.5px_0_var(--rx-violet)]",
    cardRing: "ring-1 ring-rx-violet/50 bg-rx-violet/[0.06]",
    numTile: "bg-rx-violet/15 text-rx-violet",
  },
] as const

interface ClaimSegment {
  leadingBreak: string
  claimText: string
  citationIndices: number[]
}

/**
 * Parse text into claim segments so hovering Source `i` highlights the entire
 * sentence/clause citing `[i+1]` while softening unrelated sentences.
 */
function parseClaimSegments(text: string): ClaimSegment[] {
  const segments: ClaimSegment[] = []
  // Split at sentence punctuation or newline while keeping trailing separators intact
  const tokenRegex = /([\s\S]*?(?:(?:\[\d+\])+[.,;!?]?|[.!?\n]+|$))/g
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(text)) !== null) {
    const raw = match[1]
    if (!raw) {
      if (match.index === tokenRegex.lastIndex) tokenRegex.lastIndex += 1
      continue
    }
    const leadMatch = /^([.,;!?\s]+)(.*)$/s.exec(raw)
    const leadingBreak = leadMatch ? leadMatch[1] : ""
    const body = leadMatch ? leadMatch[2] : raw

    const cites: number[] = []
    for (const m of body.matchAll(/\[(\d+)\]/g)) {
      const idx = Number(m[1]) - 1
      if (!Number.isNaN(idx)) cites.push(idx)
    }

    if (!leadingBreak && !body) continue
    segments.push({ leadingBreak, claimText: body, citationIndices: cites })
    if (tokenRegex.lastIndex >= text.length) break
  }

  return segments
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
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)
  const [lockedIndex, setLockedIndex] = React.useState<number | null>(null)
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null)
  const sourceRefs = React.useRef<(HTMLDivElement | null)[]>([])

  const activeIndex = hoveredIndex ?? lockedIndex
  const hasFocus = activeIndex !== null && activeIndex >= 0 && activeIndex < sources.length

  function select(index: number) {
    setLockedIndex((prev) => (prev === index ? null : index))
    setExpandedIndex((prev) => (prev === index ? null : index))
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    sourceRefs.current[index]?.scrollIntoView?.({
      behavior: reduced ? "auto" : "smooth",
      block: "nearest",
    })
  }

  const segments = React.useMemo(() => parseClaimSegments(text), [text])
  const activeAccent = hasFocus ? SOURCE_ACCENTS[activeIndex % SOURCE_ACCENTS.length] : null

  return (
    <div
      data-slot="cited-answer"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-4 rounded-2xl border border-border/35 bg-card p-4 sm:p-5 motion-safe:s02-dialog-in",
        className,
      )}
    >
      <p className="text-sm font-normal leading-relaxed whitespace-pre-wrap text-foreground">
        {segments.map((seg, segIdx) => {
          const segMatchesFocus = hasFocus && seg.citationIndices.includes(activeIndex)
          const parts = seg.claimText.split(/(\[\d+\])/g)

          return (
            <React.Fragment key={segIdx}>
              {seg.leadingBreak ? (
                <span
                  className={cn(
                    "transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    hasFocus && "text-muted-foreground/45",
                  )}
                >
                  {seg.leadingBreak}
                </span>
              ) : null}
              <span
                data-highlighted={segMatchesFocus || undefined}
                className={cn(
                  "rounded-sm transition-all duration-200 ease-[var(--ease-snappy)]",
                  segMatchesFocus && activeAccent
                    ? cn("px-1 py-0.5 -mx-0.5", activeAccent.sentenceHighlight)
                    : hasFocus && "text-muted-foreground/40",
                )}
              >
                {parts.map((part, partIndex) => {
                  const m = /^\[(\d+)\]$/.exec(part)
                  if (!m) return <React.Fragment key={partIndex}>{part}</React.Fragment>

                  const n = Number(m[1])
                  const sourceIndex = n - 1
                  const exists = sourceIndex >= 0 && sourceIndex < sources.length
                  if (!exists) {
                    return (
                      <span key={partIndex} className="font-dotmatrix text-xs text-muted-foreground">
                        {part}
                      </span>
                    )
                  }

                  const accent = SOURCE_ACCENTS[sourceIndex % SOURCE_ACCENTS.length]
                  const active = activeIndex === sourceIndex

                  return (
                    <button
                      key={partIndex}
                      type="button"
                      data-slot="cited-answer-marker"
                      aria-label={`Source ${n}: ${sources[sourceIndex].title}`}
                      onMouseEnter={() => setHoveredIndex(sourceIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(sourceIndex)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={() => select(sourceIndex)}
                      className={cn(
                        "mx-0.5 inline-flex translate-y-[-1px] items-center rounded border px-1.5 py-0.25 align-baseline font-dotmatrix text-[0.65rem] outline-none transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90",
                        active ? accent.badgeActive : accent.badge,
                      )}
                    >
                      {n}
                    </button>
                  )
                })}
              </span>
            </React.Fragment>
          )
        })}
      </p>

      {sources.length > 0 ? (
        <div className="flex flex-col gap-2 border-t border-border/25 pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-micro">
              {sourcesLabel} <span className="tabular-nums">{sources.length}</span>
            </p>
            <span className="font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
              {hasFocus ? `FOCUSING SOURCE [${activeIndex + 1}]` : "HOVER SOURCE TO FOCUS CLAIM"}
            </span>
          </div>

          <div className="grid gap-1.5">
            {sources.map((source, index) => {
              const accent = SOURCE_ACCENTS[index % SOURCE_ACCENTS.length]
              const active = activeIndex === index
              const expanded = expandedIndex === index

              return (
                <div
                  key={`${source.title}-${index}`}
                  ref={(element) => {
                    sourceRefs.current[index] = element
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expanded}
                  data-slot="cited-answer-source"
                  data-active={active || undefined}
                  data-expanded={expanded || undefined}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => select(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      select(index)
                    }
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-start gap-3 rounded-xl border border-border/25 bg-muted/30 p-3 text-left transition-[background-color,box-shadow,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:bg-muted/55 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted/70",
                    active && accent.cardRing,
                    hasFocus && !active && "opacity-55",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-md font-dotmatrix text-xs transition-colors",
                      active ? accent.badgeActive : accent.numTile,
                    )}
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
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open source ${index + 1}: ${source.title}`}
                          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:min-h-9 sm:min-w-9"
                        >
                          <ArrowSquareOut size={14} weight="light" />
                        </a>
                      ) : null}
                    </span>
                    <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {source.host}
                    </span>
                    <span
                      data-slot="cited-answer-snippet"
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <span className="min-h-0 overflow-hidden">
                        <span className="block pt-1 text-xs leading-relaxed font-normal text-muted-foreground">
                          {source.snippet}
                        </span>
                      </span>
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
