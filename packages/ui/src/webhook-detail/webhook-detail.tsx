import * as React from "react"
import { ArrowClockwiseIcon as ArrowClockwise } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { CodeBlock } from "../code-block/code-block"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

const webhookDetailVariants = cva(
  "flex w-full max-w-xl flex-col rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      density: {
        comfortable: "gap-4 p-4",
        compact: "gap-3 p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export interface WebhookAttempt {
  at: string
  status: number
  durationMs?: number
  message?: string
}

export interface WebhookDetailProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof webhookDetailVariants> {
  deliveryId: string
  event: string
  endpoint: string
  method?: string
  status: number
  deliveredAt: string
  payload: unknown
  headers?: Record<string, string>
  attempts?: WebhookAttempt[]
  onRetry?: (deliveryId: string) => void | Promise<void>
}

function statusChipClass(status: number) {
  if (status >= 200 && status < 300) return "bg-rx-emerald/10 text-rx-emerald"
  if (status >= 400 && status < 500) return "bg-rx-amber/10 text-rx-amber"
  if (status >= 500) return "bg-rx-rose/10 text-rx-rose"
  return "bg-muted text-muted-foreground"
}

function formatPayload(payload: unknown): string {
  if (typeof payload === "string") return payload
  try {
    return JSON.stringify(payload, null, 2) ?? ""
  } catch {
    return String(payload ?? "")
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
      {children}
    </p>
  )
}

function WebhookDetail({
  deliveryId,
  event,
  endpoint,
  method = "POST",
  status,
  deliveredAt,
  payload,
  headers,
  attempts = [],
  onRetry,
  density,
  className,
  ...props
}: WebhookDetailProps) {
  const [retrying, setRetrying] = React.useState(false)
  const payloadText = formatPayload(payload)
  const headerLines = headers
    ? Object.entries(headers)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n")
    : ""
  const succeeded = status >= 200 && status < 300

  async function retry() {
    if (retrying) return
    setRetrying(true)
    try {
      await Promise.all([
        Promise.resolve(onRetry?.(deliveryId)),
        new Promise<void>((resolve) => window.setTimeout(resolve, 600)),
      ])
    } catch {
      /* retry errors surface to the caller; the spinner always settles */
    } finally {
      setRetrying(false)
    }
  }

  const meta: Array<[string, string]> = [
    ["Delivery", deliveryId],
    ["Endpoint", endpoint],
    ["Delivered", deliveredAt],
    ["Method", method],
  ]

  return (
    <div
      data-slot="webhook-detail"
      data-status={status}
      data-delivered={succeeded}
      className={cn(webhookDetailVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="min-w-0 text-sm font-normal text-foreground">{event}</p>
        <span
          key={status}
          className={cn(
            "rounded-md px-1.5 py-0.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            statusChipClass(status),
          )}
        >
          <span className="s02-check-pop inline-block">
            {status} {succeeded ? "delivered" : "failed"}
          </span>
        </span>
        <span aria-live="polite" className="sr-only">
          {retrying ? "Retry in progress" : succeeded ? "Delivery delivered" : "Delivery failed"}
        </span>
        {onRetry ? (
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
            disabled={retrying}
            aria-busy={retrying}
            onClick={() => void retry()}
          >
            {retrying ? <Spinner className="size-3.5" /> : <ArrowClockwise size={14} weight="light" />}
            {retrying ? "Retrying" : "Retry"}
          </Button>
        ) : null}
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {meta.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {label}
            </dt>
            <dd
              className="truncate font-dotmatrix text-xs font-normal text-foreground"
              title={value}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex min-w-0 flex-col gap-1.5">
        <SectionLabel>Headers</SectionLabel>
        {headerLines ? (
          <div key={headerLines} className="s02-pop-in min-w-0 overflow-x-auto overscroll-contain">
            <CodeBlock
              code={headerLines}
              language="http"
              showLineNumbers={false}
              className="max-w-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 shadow-none"
            />
          </div>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">No headers recorded.</p>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <SectionLabel>Payload</SectionLabel>
        <div key={payloadText} className="s02-pop-in min-w-0 overflow-x-auto overscroll-contain">
          <CodeBlock
            code={payloadText}
            filename="payload.json"
            language="json"
            showLineNumbers={false}
            className="max-w-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 shadow-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <SectionLabel>Attempts</SectionLabel>
          <Badge variant="outline" className="font-dotmatrix">
            <span key={attempts.length} className="s02-check-pop inline-block tabular-nums">
              {attempts.length}
            </span>
          </Badge>
        </div>
        {attempts.length > 0 ? (
          <ol
            key={attempts.map((attempt) => attempt.status).join("-")}
            className="s02-list-in flex flex-col"
          >
            {attempts.map((attempt, index) => (
              <li
                key={`${attempt.at}-${index}`}
                className="flex flex-wrap items-center gap-2.5 border-t border-border/35 py-2 first:border-t-0 first:pt-0"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    attempt.status >= 200 && attempt.status < 300
                      ? "bg-rx-emerald"
                      : attempt.status >= 500
                        ? "bg-rx-rose"
                        : "bg-rx-amber",
                  )}
                />
                <span className="font-dotmatrix text-xs text-muted-foreground">{attempt.at}</span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 font-dotmatrix text-xs",
                    statusChipClass(attempt.status),
                  )}
                >
                  {attempt.status}
                </span>
                {attempt.durationMs !== undefined ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    {attempt.durationMs}ms
                  </span>
                ) : null}
                {attempt.message ? (
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                    {attempt.message}
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">No attempts recorded.</p>
        )}
      </div>
    </div>
  )
}

export { WebhookDetail, webhookDetailVariants }
