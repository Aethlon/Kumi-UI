import * as React from "react"
import { cn } from "@kumi/utils"

interface ResearchSource {
  id: string
  title: string
  host: string
}

interface ResearchSection {
  id: string
  title: string
  status: "done" | "writing" | "pending"
  sourceIds: string[]
}

function DeepResearchProgress({
  sources,
  sections,
  title = "Deep research",
  className,
}: {
  sources: ResearchSource[]
  sections: ResearchSection[]
  title?: string
  className?: string
}) {
  const [selectedSource, setSelectedSource] = React.useState<string | null>(
    sources[0]?.id ?? null,
  )

  return (
    <section
      data-slot="deep-research-progress"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {sources.length} SOURCES → {sections.length} SECTIONS
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="grid gap-1.5">
          <p className="text-micro px-1">Sources found</p>
          {sources.map((src) => {
            const active = src.id === selectedSource
            return (
              <button
                key={src.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSource(active ? null : src.id)}
                className={cn(
                  "flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "bg-muted/80 text-foreground shadow-[var(--shadow-surface)]"
                    : "bg-muted/35 text-muted-foreground hover:bg-muted/55",
                )}
              >
                <span className="truncate text-foreground">{src.title}</span>
                <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {src.host}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid gap-1.5">
          <p className="text-micro px-1">Synthesizing report</p>
          {sections.map((section) => {
            const fed = selectedSource
              ? section.sourceIds.includes(selectedSource)
              : false
            return (
              <div
                key={section.id}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs transition-all duration-200",
                  fed
                    ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]"
                    : "bg-muted/35",
                  selectedSource && !fed && "opacity-55",
                )}
              >
                <span className="truncate text-foreground">{section.title}</span>
                <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                  {section.status}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { DeepResearchProgress }
export type { ResearchSection, ResearchSource }
