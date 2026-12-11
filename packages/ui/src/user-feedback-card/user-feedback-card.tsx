import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "../button/button"
import { RatingInput } from "../rating-input/rating-input"
import { Textarea } from "../textarea/textarea"
import { CheckIcon, ChevronLeftIcon } from "@kumi/icons"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

const morphTransition = { ...easeSmooth, duration: 0.25 }

/*
 * UserFeedbackCard — collect a rating and an optional comment on one
 * response. Submit stays disabled until a star is picked; submitting
 * morphs the card into a recorded line with the local time and an
 * Undo that restores the form.
 */
function UserFeedbackCard({
  prompt = "How was this response?",
  description,
  defaultRating = 0,
  defaultComment = "",
  onSubmit,
  onUndo,
  className,
}: {
  prompt?: string
  description?: string
  /** Initial star rating (0–5, clamped) when uncontrolled. */
  defaultRating?: number
  /** Initial comment text when uncontrolled. */
  defaultComment?: string
  onSubmit?: (rating: number, comment: string) => void
  onUndo?: () => void
  className?: string
}) {
  const [rating, setRating] = React.useState(() =>
    Math.min(5, Math.max(0, Math.round(defaultRating))),
  )
  const [comment, setComment] = React.useState(defaultComment)
  const [submittedAt, setSubmittedAt] = React.useState<string | null>(null)

  const submitted = submittedAt !== null

  function submit() {
    if (rating === 0) return
    setSubmittedAt(
      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    )
    onSubmit?.(rating, comment.trim())
  }

  function undo() {
    setSubmittedAt(null)
    onUndo?.()
  }

  return (
    <section
      data-slot="user-feedback-card"
      aria-label={prompt}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="submitted"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            <CheckIcon className="size-4 shrink-0 text-brand" />
            <p className="min-w-0 flex-1 text-sm font-normal text-foreground">
              Thanks for the feedback
              <span className="pl-2 font-dotmatrix text-xs text-muted-foreground">
                Recorded · {submittedAt}
              </span>
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              className="min-h-11 shrink-0 gap-1 text-muted-foreground sm:min-h-8"
            >
              <ChevronLeftIcon className="size-3.5" />
              Undo
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-normal text-foreground">{prompt}</h3>
              {description ? (
                <p className="text-sm font-normal text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </div>
            <RatingInput
              value={rating}
              onValueChange={setRating}
              label="Your rating"
            />
            <Textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Tell us what worked or what missed…"
              aria-label="Feedback comment"
              rows={3}
            />
            <div className="flex items-center gap-3">
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                {rating === 0 ? "RATING REQUIRED" : `${rating}/5 SELECTED`}
              </span>
              <Button
                className="ml-auto min-h-11 sm:min-h-8"
                disabled={rating === 0}
                onClick={submit}
              >
                Send feedback
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export { UserFeedbackCard }
