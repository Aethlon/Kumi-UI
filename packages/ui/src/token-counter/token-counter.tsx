import { cn } from "@kumi/utils"

/*
 * TokenCounter — input / output / total token accounting in the dotmatrix
 * face. Figures re-settle with a short eased pop when they change; the total
 * carries the single brand dot while IN and OUT stay neutral.
 */
function Segment({
  label,
  value,
  live = false,
}: {
  label: string
  value: string
  live?: boolean
}) {
  return (
    <span data-slot="token-counter-segment" className="inline-flex items-center gap-1.5">
      <span
        aria-hidden="true"
        data-slot="token-counter-dot"
        className={cn(
          "size-1.5 shrink-0 rounded-full transition-[background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          live ? "bg-brand" : "bg-muted-foreground/40",
        )}
      />
      <span className="text-muted-foreground">{label}</span>
      <span
        key={value}
        data-slot="token-counter-value"
        className="inline-block text-foreground tabular-nums s02-pop-in"
        style={{ animationDuration: "var(--duration-micro)" }}
      >
        {value}
      </span>
    </span>
  )
}

function TokenCounter({
  input,
  output,
  className,
}: {
  input: number
  output: number
  className?: string
}) {
  const fmt = (value: number) => value.toLocaleString("en-US")
  const total = input + output
  return (
    <div
      data-slot="token-counter"
      data-input={input}
      data-output={output}
      data-total={total}
      aria-label={`${fmt(input)} input tokens, ${fmt(output)} output tokens, ${fmt(total)} total`}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-1 font-dotmatrix text-xs text-muted-foreground",
        className,
      )}
    >
      <Segment label="IN" value={fmt(input)} />
      <Segment label="OUT" value={fmt(output)} />
      <Segment label="TOTAL" value={fmt(total)} live />
    </div>
  )
}

export { TokenCounter }
