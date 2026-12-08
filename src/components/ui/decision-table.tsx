import { cn } from "@/lib/utils"

interface DecisionTableInput {
  name: string
}

interface DecisionRule {
  values: string[]
  output: string
}

function DecisionTable({
  inputs,
  rules,
  matchedIndex,
  title = "Decision table",
  className,
}: {
  inputs: DecisionTableInput[]
  rules: DecisionRule[]
  matchedIndex?: number
  title?: string
  className?: string
}) {
  return (
    <div
      data-slot="decision-table"
      className={cn(
        "w-full max-w-xl overflow-x-auto rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <table className="w-full min-w-[26rem] border-collapse text-left">
        <caption className="caption-top">
          <span className="flex items-baseline justify-between gap-3 pb-2">
            <span className="font-sans text-sm font-normal tracking-normal text-foreground normal-case">
              {title}
            </span>
            <span className="font-dotmatrix text-xs tracking-normal whitespace-nowrap text-muted-foreground uppercase">
              RULES / {rules.length}
            </span>
          </span>
        </caption>
        <thead>
          <tr className="bg-muted/50">
            {inputs.map((input, inputIndex) => (
              <th
                key={input.name}
                scope="col"
                className={cn(
                  "px-3 py-2 text-micro",
                  inputIndex === 0 && "rounded-l-lg",
                )}
              >
                {input.name}
              </th>
            ))}
            <th scope="col" className="rounded-r-lg px-3 py-2 text-micro">
              Output
            </th>
          </tr>
        </thead>
        <tbody>
          {rules.length > 0 ? (
            rules.map((rule, ruleIndex) => {
              const matched = ruleIndex === matchedIndex
              return (
                <tr
                  key={ruleIndex}
                  data-matched={matched || undefined}
                  aria-current={matched || undefined}
                  className={cn(
                    "transition-colors duration-200 ease-[var(--ease-snappy)]",
                    matched ? "bg-brand/10" : "hover:bg-muted/40",
                  )}
                >
                  {inputs.map((input, inputIndex) => (
                    <td
                      key={input.name}
                      className="border-b border-border/30 px-3 py-2.5 font-dotmatrix text-xs whitespace-nowrap text-foreground"
                    >
                      {rule.values[inputIndex] ?? (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  ))}
                  <td className="border-b border-border/30 px-3 py-2.5 text-sm font-normal whitespace-nowrap text-foreground">
                    {rule.output}
                  </td>
                </tr>
              )
            })
          ) : (
            <tr>
              <td
                colSpan={inputs.length + 1}
                className="px-3 py-4 text-sm font-normal text-muted-foreground"
              >
                No rules defined.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export { DecisionTable }
export type { DecisionRule, DecisionTableInput }
