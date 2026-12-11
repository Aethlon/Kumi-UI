import {
  ArrowRightIcon as ArrowRight,
  CircleCheckIcon as CheckCircle,
  MinusCircleIcon as MinusCircle,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

type FallbackStatus = "ok" | "failed" | "skipped"

interface FallbackModel {
  name: string
  status: FallbackStatus
  latency?: number
  detail?: string
}

const STATUS_LABEL: Record<FallbackStatus, string> = {
  ok: "OK",
  failed: "FAILED",
  skipped: "SKIPPED",
}

function FallbackChain({
  models,
  title = "Model fallback",
  responseLabel = "Response",
  className,
}: {
  models: FallbackModel[]
  title?: string
  responseLabel?: string
  className?: string
}) {
  const okIndex = models.findIndex((model) => model.status === "ok")
  const hasOk = okIndex >= 0
  const totalLatency = hasOk
    ? models
        .slice(0, okIndex + 1)
        .reduce((sum, model) => sum + (model.latency ?? 0), 0)
    : 0
  const hasLatency = hasOk && models.slice(0, okIndex + 1).some((model) => model.latency !== undefined)

  return (
    <div
      data-slot="fallback-chain"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
          {models.length} MODELS{hasOk ? ` · #${okIndex + 1} OK` : ""}
        </p>
      </div>

      {models.length > 0 ? (
        <div className="w-full overflow-x-auto overscroll-contain pb-1">
          <div className="flex min-w-[32rem] items-stretch gap-2">
            {models.map((model, index) => (
              <div key={`${model.name}-${index}`} className="contents">
                {index > 0 ? (
                  <ArrowRight
                    size={16}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "shrink-0 self-center",
                      model.status === "ok" || index <= okIndex
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60",
                    )}
                  />
                ) : null}
                <div
                  data-status={model.status}
                  data-active={index === okIndex || undefined}
                  style={{ animationDelay: `${Math.min(index * 60, 240)}ms` }}
                  className={cn(
                    "s02-overlay-in flex w-40 shrink-0 flex-col gap-2 rounded-xl bg-muted/50 p-3 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    model.status === "skipped" && "opacity-60",
                    index === okIndex && "bg-brand/10 ring-1 ring-brand/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-dotmatrix text-xs text-muted-foreground">
                      #{index + 1}
                    </span>
                    {model.status === "ok" ? (
                      <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-brand" />
                    ) : model.status === "failed" ? (
                      <XCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
                    ) : (
                      <MinusCircle size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                    )}
                  </div>
                  <p className="text-sm leading-tight font-normal text-foreground">{model.name}</p>
                  {model.detail ? (
                    <p
                      className={cn(
                        "text-xs leading-snug font-normal",
                        model.status === "failed" ? "text-rx-rose" : "text-muted-foreground",
                      )}
                    >
                      {model.detail}
                    </p>
                  ) : null}
                  <p className="mt-auto flex flex-wrap items-baseline gap-x-2 font-dotmatrix text-xs text-muted-foreground">
                    {model.latency !== undefined ? (
                      <span>{model.latency.toLocaleString()} ms</span>
                    ) : null}
                    <span
                      className={cn(
                        model.status === "ok" && "text-brand",
                        model.status === "failed" && "text-rx-rose",
                        model.status === "skipped" && "text-muted-foreground",
                      )}
                    >
                      {STATUS_LABEL[model.status]}
                    </span>
                  </p>
                </div>
              </div>
            ))}

            {hasOk ? (
              <div className="contents">
                <ArrowRight
                  size={16}
                  weight="light"
                  aria-hidden
                  className="shrink-0 self-center text-brand"
                />
                <div
                  style={{ animationDelay: `${Math.min((okIndex + 1) * 60, 240)}ms` }}
                  className="s02-overlay-in flex w-40 shrink-0 flex-col gap-2 rounded-xl bg-brand/10 p-3 ring-1 ring-brand/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-dotmatrix text-xs text-brand">OK</span>
                    <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-brand" />
                  </div>
                  <p className="text-sm leading-tight font-normal text-foreground">{responseLabel}</p>
                  <p className="mt-auto font-dotmatrix text-xs text-muted-foreground">
                    {hasLatency ? `${totalLatency.toLocaleString()} ms total` : "SERVED"}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No models configured.</p>
      )}
    </div>
  )
}

export { FallbackChain }
export type { FallbackModel, FallbackStatus }
