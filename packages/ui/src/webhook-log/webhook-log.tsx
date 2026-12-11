import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { Button } from "../button/button"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

interface WebhookDelivery {
  id: string
  url: string
  method: string
  status: number
  time: string
  event: string
  headers?: Record<string, string>
  body?: string
}

function statusChipClass(status: number) {
  if (status >= 200 && status < 300) return "bg-rx-emerald/10 text-rx-emerald"
  if (status >= 400 && status < 500) return "bg-rx-amber/10 text-rx-amber"
  if (status >= 500) return "bg-rx-rose/10 text-rx-rose"
  return "bg-muted text-muted-foreground"
}

function matchesFilter(filter: string, status: number) {
  if (filter === "all") return true
  if (filter === "2xx") return status >= 200 && status < 300
  if (filter === "4xx") return status >= 400 && status < 500
  if (filter === "5xx") return status >= 500
  return true
}

function formatHeaders(headers?: Record<string, string>) {
  if (!headers) return null
  const entries = Object.entries(headers)
  if (entries.length === 0) return null
  return entries.map(([key, value]) => `${key}: ${value}`).join("\n")
}

function WebhookLog({
  deliveries,
  title = "Webhook deliveries",
  onRetry,
  className,
}: {
  deliveries: WebhookDelivery[]
  title?: string
  onRetry?: (id: string) => void | Promise<void>
  className?: string
}) {
  const [filter, setFilter] = React.useState<string>("all")
  const [expandedId, setExpandedId] = React.useState<string | null>(null)
  const [retryingIds, setRetryingIds] = React.useState<Set<string>>(new Set())
  const visible = deliveries.filter((delivery) => matchesFilter(filter, delivery.status))

  async function retry(id: string) {
    if (retryingIds.has(id)) return
    setRetryingIds((prev) => new Set(prev).add(id))
    try {
      await Promise.all([
        Promise.resolve(onRetry?.(id)),
        new Promise<void>((resolve) => window.setTimeout(resolve, 800)),
      ])
    } catch {
      /* retry errors surface to the caller; the spinner always settles */
    } finally {
      setRetryingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  return (
    <div
      data-slot="webhook-log"
      data-filter={filter}
      data-visible={visible.length}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <SegmentedControl
          size="sm"
          value={filter}
          onValueChange={setFilter}
          options={[
            { value: "all", label: "All" },
            { value: "2xx", label: "2xx" },
            { value: "4xx", label: "4xx" },
            { value: "5xx", label: "5xx" },
          ]}
        />
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          <span key={visible.length} className="s02-check-pop inline-block">
            {visible.length} DELIVERIES
          </span>
        </span>
      </div>
      <div key={filter} data-slot="webhook-log-list" className="s02-list-in flex flex-col">
        {visible.map((delivery) => {
          const expanded = expandedId === delivery.id
          const retrying = retryingIds.has(delivery.id)
          const headers = formatHeaders(delivery.headers)
          return (
            <div key={delivery.id} className="border-t border-border/30 first:border-t-0">
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpandedId(expanded ? null : delivery.id)}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2 py-2 text-left outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted/60 motion-reduce:transition-none"
              >
                <span
                  className={cn(
                    "shrink-0 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)]",
                    statusChipClass(delivery.status),
                  )}
                >
                  {delivery.status}
                </span>
                <span className="w-14 shrink-0 font-dotmatrix text-xs font-medium text-foreground">
                  {delivery.method}
                </span>
                <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground/90">
                  {delivery.url}
                </span>
                <span className="hidden max-w-32 truncate text-sm font-normal text-muted-foreground sm:block">
                  {delivery.event}
                </span>
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                  {delivery.time}
                </span>
                <CaretDown
                  size={14}
                  weight="light"
                  aria-hidden
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]",
                    expanded && "rotate-180",
                  )}
                />
              </button>
              <div
                data-slot="webhook-log-detail"
                data-open={expanded}
                inert={!expanded}
                aria-hidden={!expanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  expanded ? "opacity-100 [grid-template-rows:1fr]" : "opacity-0 [grid-template-rows:0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="mb-2 px-2 pt-1 pb-1">
                    <div className="flex flex-col gap-3 rounded-lg bg-muted/50 px-3 py-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-micro">Delivery details</p>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          {delivery.id} · {delivery.event}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-auto min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
                          disabled={retrying}
                          aria-busy={retrying}
                          aria-label={`Retry delivery ${delivery.id}`}
                          onClick={() => void retry(delivery.id)}
                        >
                          {retrying ? <Spinner className="size-3.5" /> : null}
                          {retrying ? "Retrying" : "Retry"}
                        </Button>
                      </div>
                      <div className="flex min-w-0 flex-col gap-1.5">
                        <p className="text-micro">Headers</p>
                        {headers ? (
                          <pre className="max-w-full overflow-x-auto overscroll-contain font-dotmatrix text-xs leading-relaxed text-foreground/90">
                            {headers}
                          </pre>
                        ) : (
                          <p className="text-sm font-normal text-muted-foreground">
                            No headers recorded.
                          </p>
                        )}
                      </div>
                      <div className="flex min-w-0 flex-col gap-1.5">
                        <p className="text-micro">Body</p>
                        {delivery.body ? (
                          <pre className="max-w-full overflow-x-auto overscroll-contain font-dotmatrix text-xs leading-relaxed text-foreground/90">
                            {delivery.body}
                          </pre>
                        ) : (
                          <p className="text-sm font-normal text-muted-foreground">
                            No body recorded.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        {visible.length === 0 ? (
          <p className="py-4 text-center text-sm font-normal text-muted-foreground">
            No deliveries in this range.
          </p>
        ) : null}
      </div>
    </div>
  )
}

export { WebhookLog }
export type { WebhookDelivery }
