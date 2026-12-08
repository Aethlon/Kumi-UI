import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CaretLeft, Check, X } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { easeSmooth } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface SmartRecommendationItem {
  id: string
  /** Short pill label; falls back to the title. */
  label?: string
  title: string
  body: string
  /** Confidence 0–1, shown as a mono percentage. */
  confidence: number
}

type SmartRecommendationState = "suggesting" | "accepted" | "dismissed"

const morphTransition = { ...easeSmooth, duration: 0.25 }

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

interface SmartRecommendationProps {
  recommendations: SmartRecommendationItem[]
  defaultIndex?: number
  onAccept?(id: string): void
  onDismiss?(id: string): void
  className?: string
}

function SmartRecommendation({
  recommendations,
  defaultIndex = 0,
  onAccept,
  onDismiss,
  className,
}: SmartRecommendationProps) {
  const [selected, setSelected] = React.useState(() =>
    Math.min(recommendations.length - 1, Math.max(0, defaultIndex)),
  )
  const [state, setState] = React.useState<SmartRecommendationState>("suggesting")

  const index = Math.min(selected, Math.max(recommendations.length - 1, 0))
  const current = recommendations[index]

  function accept() {
    if (!current) return
    setState("accepted")
    onAccept?.(current.id)
  }

  function dismiss() {
    if (!current) return
    setState("dismissed")
    onDismiss?.(current.id)
  }

  function undo() {
    setState("suggesting")
  }

  if (!current) {
    return (
      <div
        data-slot="smart-recommendation"
        className={cn(
          "w-full max-w-md rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
          className,
        )}
      >
        <p className="text-sm font-normal text-muted-foreground">No suggestion available.</p>
      </div>
    )
  }

  const pct = Math.round(clamp01(current.confidence) * 100)
  const accepted = state === "accepted"

  return (
    <motion.div
      layout
      data-slot="smart-recommendation"
      data-state={state}
      transition={morphTransition}
      className={cn("w-full max-w-md", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "suggesting" ? (
          <motion.div
            key="suggesting"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-micro">Suggestion</p>
              <p className="flex items-baseline gap-1.5">
                <span className="text-micro">Confidence</span>
                <span className="font-dotmatrix text-xs text-foreground">{pct}%</span>
              </p>
            </div>

            {recommendations.length > 1 ? (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Alternatives">
                {recommendations.map((recommendation, pillIndex) => {
                  const active = pillIndex === index
                  return (
                    <button
                      key={recommendation.id}
                      type="button"
                      aria-pressed={active}
                      aria-label={`Show ${recommendation.label ?? recommendation.title}`}
                      onClick={() => setSelected(pillIndex)}
                      className={cn(
                        "max-w-44 truncate rounded-full px-2.5 py-1 text-xs font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                        active
                          ? "bg-brand/10 text-brand"
                          : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {recommendation.label ?? recommendation.title}
                    </button>
                  )
                })}
              </div>
            ) : null}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={morphTransition}
                className="flex flex-col gap-1.5"
              >
                <p className="text-sm font-normal text-foreground">{current.title}</p>
                <p className="text-sm leading-relaxed font-normal text-muted-foreground">
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={dismiss} className="flex-1">
                Dismiss
              </Button>
              <Button size="sm" onClick={accept} className="flex-1">
                Accept
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={state}
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            {accepted ? (
              <Check size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
            ) : (
              <X size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            )}
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              {accepted ? "Accepted" : "Dismissed"} · {current.title}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              className="gap-1 text-muted-foreground"
            >
              <CaretLeft size={14} weight="light" aria-hidden />
              Undo
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { SmartRecommendation }
export type { SmartRecommendationItem, SmartRecommendationState }
