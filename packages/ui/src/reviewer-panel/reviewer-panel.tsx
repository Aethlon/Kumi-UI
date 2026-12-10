import { ArrowRight, ShieldCheck } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { reviewerPanelVariants, type ReviewerPanelVariantProps } from "./reviewer-panel.variants"
import type { ReviewerPanelProps, ReviewerVerdict } from "./reviewer-panel.types"

const VERDICT_MAP: Record<ReviewerVerdict, { pill: AgentPillStatus; label: string }> = {
  pending: { pill: "idle", label: "Pending" },
  approve: { pill: "done", label: "Approved" },
  "request-changes": { pill: "failed", label: "Changes requested" },
  comment: { pill: "waiting", label: "Commented" },
}

function ReviewerPanel({
  title = "Reviews",
  subtitle,
  reviews,
  onAdvanceReview,
  variant,
  size,
  className,
}: ReviewerPanelProps & ReviewerPanelVariantProps) {
  const approved = reviews.filter((r) => r.verdict === "approve").length
  const changes = reviews.filter((r) => r.verdict === "request-changes").length
  const reviewed = reviews.filter((r) => r.verdict !== "pending").length
  const percent = reviews.length > 0 ? Math.round((reviewed / reviews.length) * 100) : 0
  const aggregate: AgentPillStatus =
    changes > 0 ? "failed" : reviewed === reviews.length && reviews.length > 0 ? "done" : "idle"

  return (
    <AgentSurface
      data-slot="reviewer-panel"
      aria-label={title}
      className={cn(reviewerPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ShieldCheck size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregate} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Reviewed", value: `${reviewed}/${reviews.length}` },
          { label: "Approved", value: approved },
          { label: "Changes requested", value: changes },
        ]}
      />

      <Progress value={percent} aria-label={`${reviewed} of ${reviews.length} reviews complete`} />

      {reviews.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No reviews pending.</p>
      ) : (
        <ul className="grid gap-1.5">
          {reviews.map((review) => {
            const mapped = VERDICT_MAP[review.verdict]
            return (
              <li
                key={review.id}
                className="flex flex-col gap-1 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
              >
                <div className="flex items-center gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-1.5">
                    <AgentMark name={review.author} size="sm" />
                    <p className="min-w-0 truncate text-sm font-normal text-foreground">
                      {review.title}
                    </p>
                  </div>
                  <AgentStatusPill status={mapped.pill} label={mapped.label} />
                  {onAdvanceReview ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance review ${review.title}`}
                      onClick={() => onAdvanceReview(review.id)}
                    >
                      <ArrowRight size={12} weight="light" aria-hidden />
                    </Button>
                  ) : null}
                </div>
                <p className="truncate pl-7 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {review.author.toUpperCase()}
                  {review.summary ? <span> · {review.summary}</span> : null}
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { ReviewerPanel }
