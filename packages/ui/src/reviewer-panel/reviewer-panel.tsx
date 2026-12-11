import { ArrowRightIcon as ArrowRight, ShieldCheckIcon as ShieldCheck } from "@kumi/icons"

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

/* Stagger rows in on mount, capped so the cascade tops out at 300ms. */
function revealDelay(index: number) {
  return { animationDelay: `${Math.min(index, 9) * 30}ms` }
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
          {
            label: "Reviewed",
            value: (
              <span key={`${reviewed}/${reviews.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
                {reviewed}/{reviews.length}
              </span>
            ),
          },
          {
            label: "Approved",
            value: (
              <span key={approved} className="s02-pop-in inline-block motion-reduce:animate-none">
                {approved}
              </span>
            ),
          },
          {
            label: "Changes requested",
            value: (
              <span key={changes} className="s02-pop-in inline-block motion-reduce:animate-none">
                {changes}
              </span>
            ),
          },
        ]}
      />

      <Progress value={percent} aria-label={`${reviewed} of ${reviews.length} reviews complete`} />

      {reviews.length === 0 ? (
        <p className="s02-reveal text-xs font-normal text-muted-foreground motion-reduce:animate-none">No reviews pending.</p>
      ) : (
        <ul className="grid gap-1.5">
          {reviews.map((review, index) => {
            const mapped = VERDICT_MAP[review.verdict]
            return (
              <li
                key={review.id}
                data-verdict={review.verdict}
                style={revealDelay(index)}
                className="s02-reveal flex min-w-0 flex-col gap-1 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:animate-none"
              >
                <div className="flex items-center gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-1.5">
                    <AgentMark name={review.author} size="sm" />
                    <p className="min-w-0 truncate text-sm font-normal text-foreground">
                      {review.title}
                    </p>
                  </div>
                  <AgentStatusPill
                    status={mapped.pill}
                    label={mapped.label}
                    className="transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)]"
                  />
                  {onAdvanceReview ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance review ${review.title}`}
                      onClick={() => onAdvanceReview(review.id)}
                      className="size-11 shrink-0 active:scale-[0.95] sm:size-6"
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
