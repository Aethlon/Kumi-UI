import * as React from "react"
import { BookOpen } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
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
  excerpt?: string
}

function DeepResearchProgress({
  sources,
  sections,
  title = "Deep research",
  subtitle,
  showTelemetry = true,
  className,
}: {
  sources: ResearchSource[]
  sections: ResearchSection[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedSource, setSelectedSource] = React.useState<string | null>(
    sources[0]?.id ?? null,
  )

  const colW = 210
  const gapW = 76
  const svgW = colW * 2 + gapW
  const rowH = 52
  const svgH = Math.max(sources.length, sections.length) * rowH + 16
  const srcIndex = new Map(sources.map((s, i) => [s.id, i]))

  const writingCount = sections.filter((s) => s.status === "writing").length

  return (
    <AgentSurface
      data-slot="deep-research-progress"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <BookOpen size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={writingCount > 0 ? "running" : "done"}
            label={writingCount > 0 ? "Synthesizing" : "Complete"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Sources read", value: sources.length },
            { label: "Sections", value: `${sections.filter((s) => s.status === "done").length}/${sections.length}` },
            { label: "Cited filter", value: sources.find((s) => s.id === selectedSource)?.host ?? "All" },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto">
        <div className="relative min-w-[496px]" style={{ height: svgH }}>
          {/* SVG bezier source -> section flow connectors */}
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="pointer-events-none absolute inset-0 size-full"
            aria-hidden
          >
            {sections.flatMap((section, secIdx) =>
              section.sourceIds.map((srcId) => {
                const sIdx = srcIndex.get(srcId)
                if (sIdx === undefined) return null
                const y1 = 8 + sIdx * rowH + 22
                const y2 = 8 + secIdx * rowH + 22
                const x1 = colW
                const x2 = colW + gapW
                const lit = selectedSource === srcId || selectedSource === null
                return (
                  <path
                    key={`${srcId}-${section.id}`}
                    d={`M ${x1} ${y1} C ${x1 + 36} ${y1}, ${x2 - 36} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeOpacity={lit ? 0.65 : 0.1}
                    strokeWidth={lit && selectedSource === srcId ? 1.8 : 1.1}
                    strokeDasharray={section.status === "writing" ? "4 3" : undefined}
                    className="transition-opacity duration-200"
                  />
                )
              }),
            )}
          </svg>

          <div
            className="relative grid"
            style={{ gridTemplateColumns: `${colW}px ${gapW}px ${colW}px` }}
          >
            <div className="grid gap-2 pt-2">
              {sources.map((src) => {
                const active = src.id === selectedSource
                return (
                  <button
                    key={src.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSource(active ? null : src.id)}
                    style={{ height: rowH - 8 }}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg px-2.5 text-left text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                      active
                        ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                        : "bg-muted/45 text-foreground hover:bg-muted/70",
                    )}
                  >
                    <span className="truncate">{src.title}</span>
                    <span className="shrink-0 font-dotmatrix text-[0.6rem] opacity-70">
                      {src.host}
                    </span>
                  </button>
                )
              })}
            </div>
            <div aria-hidden />
            <div className="grid gap-2 pt-2">
              {sections.map((section) => {
                const fed = selectedSource
                  ? section.sourceIds.includes(selectedSource)
                  : true
                return (
                  <div
                    key={section.id}
                    style={{ height: rowH - 8 }}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg px-2.5 text-xs transition-opacity duration-200",
                      fed
                        ? "bg-muted/70 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]"
                        : "bg-muted/25 opacity-35",
                    )}
                  >
                    <span className="truncate text-foreground">{section.title}</span>
                    <span className="shrink-0 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
                      {section.status}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </AgentSurface>
  )
}

export { DeepResearchProgress }
export type { ResearchSection, ResearchSource }
