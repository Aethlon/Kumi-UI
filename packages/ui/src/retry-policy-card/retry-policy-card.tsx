import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Button } from "../button/button"
import { Field } from "../field/field"
import { NumberInput } from "../number-input/number-input"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type RetryStrategy = "fixed" | "exponential"

interface RetryPolicy {
  maxRetries: number
  strategy: RetryStrategy
  baseDelayMs: number
  jitter: boolean
}

const DEFAULT_POLICY: RetryPolicy = {
  maxRetries: 3,
  strategy: "exponential",
  baseDelayMs: 500,
  jitter: true,
}

function RetryPolicyCard({
  defaultPolicy,
  onSave,
  className,
}: {
  defaultPolicy?: Partial<RetryPolicy>
  onSave?: (policy: RetryPolicy) => void
  className?: string
}) {
  const [policy, setPolicy] = React.useState<RetryPolicy>({
    ...DEFAULT_POLICY,
    ...defaultPolicy,
  })
  const [saved, setSaved] = React.useState(false)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 1600)
    return () => window.clearTimeout(timer)
  }, [saved])

  function save(event: React.FormEvent) {
    event.preventDefault()
    onSave?.(policy)
    setSaved(true)
  }

  return (
    <form
      data-slot="retry-policy-card"
      data-saved={saved}
      data-strategy={policy.strategy}
      onSubmit={save}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">Retry policy</p>
        <p
          key={policy.strategy}
          className="s02-pop-in font-dotmatrix text-xs text-muted-foreground uppercase motion-reduce:animate-none"
        >
          {policy.strategy}
        </p>
      </div>

      <div className="s02-reveal grid gap-4 motion-reduce:animate-none">
        <Field label="Max retries">
          <NumberInput
            value={policy.maxRetries}
            min={0}
            max={10}
            step={1}
            aria-label="Max retries"
            onValueChange={(value) =>
              setPolicy((current) => ({ ...current, maxRetries: value ?? 0 }))
            }
          />
        </Field>

        <div className="grid gap-2">
          <span className="text-micro">Backoff strategy</span>
          <SegmentedControl
            options={[
              { value: "fixed", label: "Fixed" },
              { value: "exponential", label: "Exponential" },
            ]}
            value={policy.strategy}
            onValueChange={(value) =>
              setPolicy((current) => ({
                ...current,
                strategy: value as RetryStrategy,
              }))
            }
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-micro">Base delay</span>
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)]">
              {policy.baseDelayMs}ms
            </span>
          </div>
          <Slider
            value={[policy.baseDelayMs]}
            min={100}
            max={5000}
            step={250}
            aria-label="Base delay"
            onValueChange={(value) =>
              setPolicy((current) => ({
                ...current,
                baseDelayMs: Array.isArray(value) ? (value[0] ?? 0) : value,
              }))
            }
          />
        </div>

        <div className="flex min-h-11 items-center justify-between gap-3 sm:min-h-0">
          <span className="min-w-0">
            <span className="block text-sm font-normal text-foreground">
              Add jitter
            </span>
            <span className="block text-xs font-normal text-muted-foreground">
              Randomize each retry delay
            </span>
          </span>
          <Switch
            aria-label="Add jitter"
            checked={policy.jitter}
            onCheckedChange={(checked) =>
              setPolicy((current) => ({ ...current, jitter: checked === true }))
            }
          />
        </div>
      </div>

      <Button type="submit" size="sm" className="min-h-11 min-w-28 self-start active:scale-[0.98] sm:min-h-7">
        <span
          aria-hidden
          className="relative inline-flex size-4 shrink-0 items-center justify-center motion-reduce:transition-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={saved ? "check" : "empty"}
              className="absolute inset-0 flex items-center justify-center"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.6 }}
              transition={{ duration: reduceMotion ? 0 : 0.15, ease: [0.25, 1, 0.5, 1] }}
            >
              {saved ? <CheckIcon /> : null}
            </motion.span>
          </AnimatePresence>
        </span>
        <span aria-live="polite">{saved ? "Saved" : "Save policy"}</span>
      </Button>
    </form>
  )
}

export { RetryPolicyCard }
export type { RetryPolicy, RetryStrategy }
