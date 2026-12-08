import { cn } from "@kumi/utils"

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
  return (
    <div
      data-slot="token-counter"
      aria-label={`${fmt(input)} input tokens, ${fmt(output)} output tokens`}
      className={cn("inline-flex flex-wrap items-center gap-x-4 gap-y-1 font-dotmatrix text-xs text-muted-foreground", className)}
    >
      <span>
        IN <span className="text-foreground">{fmt(input)}</span>
      </span>
      <span>
        OUT <span className="text-foreground">{fmt(output)}</span>
      </span>
      <span>
        TOTAL <span className="text-brand">{fmt(input + output)}</span>
      </span>
    </div>
  )
}

export { TokenCounter }
