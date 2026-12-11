import type * as React from "react"
import { ArrowRightIcon as ArrowRight, SearchIcon as MagnifyingGlass } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { researcherPanelVariants, type ResearcherPanelVariantProps } from "./researcher-panel.variants"
import type {
  ResearcherConfidence,
  ResearcherPanelProps,
  ResearcherSourceStatus,
} from "./researcher-panel.types"

const PILL_MAP: Record<ResearcherSourceStatus, { pill: AgentPillStatus; label: string }> = {
  pending: { pill: "idle", label: "Unread" },
  running: { pill: "running", label: "Reading" },
  done: { pill: "done", label: "Read" },
  failed: { pill: "failed", label: "Failed" },
}

const CONFIDENCE_LABEL: Record<ResearcherConfidence, string> = {
  high: "High confidence",
  medium: "Medium confidence",
  low: "Low confidence",
}

/* Confidence hue rides the badge, paired with its printed word. */
const CONFIDENCE_TONE: Record<ResearcherConfidence, string> = {
  high: "text-rx-emerald ring-1 ring-rx-emerald/25",
  medium: "text-rx-amber ring-1 ring-rx-amber/25",
  low: "text-rx-rose ring-1 ring-rx-rose/25",
}

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
}

function ResearcherPanel({
  title = "Research",
  subtitle,
  sources,
  onAdvanceSource,
  variant,
  size,
  className,
}: ResearcherPanelProps & ResearcherPanelVariantProps) {
  const read = sources.filter((s) => s.status === "done").length
  const high = sources.filter((s) => s.confidence === "high").length
  const percent = sources.length > 0 ? Math.round((read / sources.length) * 100) : 0
  const aggregate: AgentPillStatus = sources.some((s) => s.status === "failed")
    ? "failed"
    : sources.some((s) => s.status === "running")
      ? "running"
      : sources.length > 0 && read === sources.length
        ? "done"
        : "idle"

  return (
    <AgentSurface
      data-slot="researcher-panel"
      aria-label={title}
      className={cn(researcherPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <MagnifyingGlass size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregate} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Sources", value: <LiveValue value={sources.length} /> },
          { label: "Read", value: <LiveValue value={read} /> },
          { label: "High confidence", value: <LiveValue value={high} /> },
        ]}
      />

      <Progress value={percent} aria-label={`${read} of ${sources.length} sources read`} />

      {sources.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No sources gathered yet.</p>
      ) : (
        <ul className="s02-list-in grid gap-1.5">
          {sources.map((source) => {
            const mapped = PILL_MAP[source.status]
            return (
              <li
                key={source.id}
                data-status={source.status}
                className="flex flex-col gap-1.5 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                    {source.title}
                  </p>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
                      CONFIDENCE_TONE[source.confidence],
                    )}
                  >
                    {CONFIDENCE_LABEL[source.confidence].split(" ")[0]}
                  </Badge>
                  <span
                    key={source.status}
                    className="shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)_both]"
                  >
                    <AgentStatusPill status={mapped.pill} label={mapped.label} />
                  </span>
                  {onAdvanceSource ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance source ${source.title}`}
                      onClick={() => onAdvanceSource(source.id)}
                      className="max-sm:size-11 shrink-0"
                    >
                      <ArrowRight size={12} weight="light" aria-hidden />
                    </Button>
                  ) : null}
                </div>
                {source.excerpt ? (
                  <p className="line-clamp-2 text-xs font-normal text-muted-foreground">
                    {source.excerpt}
                  </p>
                ) : null}
                <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {source.source.toUpperCase()}
                  {source.domain ? <span> · {source.domain}</span> : null}
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { ResearcherPanel }
