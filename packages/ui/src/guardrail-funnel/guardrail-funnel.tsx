import { cn } from "@kumi/utils"

interface GuardrailStage {
  label: string
  incoming: number
  blocked: number
}

function GuardrailFunnel({
  stages,
  className,
}: {
  stages: GuardrailStage[]
  className?: string
}) {
  const max = Math.max(1, ...stages.map((stage) => stage.incoming))

  return (
    <div
      data-slot="guardrail-funnel"
      className={cn("s02-list-in flex w-full max-w-md flex-col gap-1.5", className)}
    >
      {stages.map((stage, index) => {
        const incoming = Math.max(0, stage.incoming)
        const blocked = Math.min(Math.max(0, stage.blocked), incoming)
        const passed = Math.max(0, incoming - blocked)
        const width = incoming > 0 ? Math.max(12, (incoming / max) * 100) : 0
        const passedPct = incoming > 0 ? (passed / incoming) * 100 : 0
        const blockedPct = 100 - passedPct
        return (
          <div key={stage.label} className="grid gap-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate text-sm font-normal text-foreground">
                {stage.label}
              </span>
              <span className="flex shrink-0 items-baseline gap-2.5 font-dotmatrix text-xs">
                <span className="text-muted-foreground">
                  {passed.toLocaleString("en-US")} passed
                </span>
                <span
                  className={cn(
                    stage.blocked > 0 ? "text-rx-rose" : "text-muted-foreground",
                  )}
                >
                  {stage.blocked.toLocaleString("en-US")} blocked
                </span>
              </span>
            </div>
            <div
              className="mx-auto h-7 transition-[width] duration-500 ease-[var(--ease-smooth)]"
              style={{
                width: `${width}%`,
                transitionDelay: `${Math.min(index * 60, 240)}ms`,
              }}
            >
              <div className="flex h-full w-full overflow-hidden rounded-md bg-muted/40">
                <div
                  aria-hidden
                  className="h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  style={{
                    width: `${passedPct}%`,
                    transitionDelay: `${Math.min(index * 60, 240)}ms`,
                    backgroundColor: `color-mix(in srgb, var(--brand) ${Math.max(24, 88 - index * 13)}%, transparent)`,
                  }}
                />
                {blocked > 0 ? (
                  <div
                    aria-hidden
                    className="h-full bg-[repeating-linear-gradient(45deg,var(--rx-rose)_0px_5px,transparent_5px_10px)] opacity-80 transition-[width] duration-500 ease-[var(--ease-smooth)]"
                    style={{ width: `${blockedPct}%` }}
                  />
                ) : null}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { GuardrailFunnel }
export type { GuardrailStage }
