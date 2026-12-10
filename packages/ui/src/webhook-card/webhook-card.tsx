import * as React from "react"
import { ArrowClockwise, Bell, CaretDown, Check, CircleNotch, Copy } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { webhookCardVariants, type WebhookCardVariantProps } from "./webhook-card.variants"
import type { WebhookCardProps, WebhookCardStatus } from "./webhook-card.types"

const STATUS_META: Record<WebhookCardStatus, { label: string; badge: string; dot: string }> = {
  delivered: { label: "Delivered", badge: "bg-rx-emerald/10 text-rx-emerald", dot: "bg-rx-emerald" },
  pending: { label: "Pending", badge: "bg-rx-amber/10 text-rx-amber", dot: "bg-rx-amber" },
  failed: { label: "Failed", badge: "bg-rx-rose/10 text-rx-rose", dot: "bg-rx-rose" },
  retrying: { label: "Retrying", badge: "bg-rx-sky/10 text-rx-sky", dot: "bg-rx-sky" },
}

function WebhookCard({
  title = "Webhook",
  event,
  endpoint,
  status = "pending",
  attempts = 1,
  maxAttempts = 5,
  payload,
  signature,
  receivedAt,
  defaultOpen = false,
  onRedeliver,
  onCopy,
  className,
  variant,
  size = "md",
  ...props
}: WebhookCardProps & WebhookCardVariantProps) {
  const [currentStatus, setCurrentStatus] = React.useState<WebhookCardStatus>(status)
  const [attemptCount, setAttemptCount] = React.useState(attempts)
  const [open, setOpen] = React.useState(defaultOpen)
  const [copied, setCopied] = React.useState(false)
  const retryTimer = React.useRef<number | undefined>(undefined)
  const copyTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => {
    if (retryTimer.current !== undefined) window.clearTimeout(retryTimer.current)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  const payloadText = React.useMemo(() => {
    if (payload === undefined) return ""
    return typeof payload === "string" ? payload : JSON.stringify(payload, null, 2)
  }, [payload])

  const meta = STATUS_META[currentStatus]
  const progress = maxAttempts > 0 ? Math.min(100, Math.round((attemptCount / maxAttempts) * 100)) : 0
  const canRedeliver = currentStatus !== "retrying" && attemptCount < maxAttempts

  function redeliver() {
    if (!canRedeliver) return
    const next = attemptCount + 1
    setAttemptCount(next)
    setCurrentStatus("retrying")
    onRedeliver?.(next)
    if (retryTimer.current !== undefined) window.clearTimeout(retryTimer.current)
    retryTimer.current = window.setTimeout(() => setCurrentStatus("delivered"), 900)
  }

  async function copyPayload() {
    onCopy?.(payloadText)
    try { await navigator.clipboard?.writeText(payloadText) } catch { /* ignore */ }
    setCopied(true)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section data-slot="webhook-card" aria-label={title} className={cn(webhookCardVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Bell size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="text-sm font-normal text-foreground">{title}</span>
        <Badge variant="outline" className={cn("font-dotmatrix text-xs", meta.badge)}>
          <span aria-hidden="true" className={cn("size-1.5 rounded-full", meta.dot, currentStatus === "retrying" && "motion-safe:animate-pulse")} />
          {meta.label}
        </Badge>
        <span className="flex-1" />
        <span className="font-dotmatrix text-xs text-muted-foreground">ATTEMPT {attemptCount}/{maxAttempts}</span>
      </div>

      <div className="flex flex-col gap-1 px-4">
        <p className="font-dotmatrix text-xs break-all text-foreground">{event}</p>
        {endpoint ? <p title={endpoint} className="truncate font-dotmatrix text-xs text-muted-foreground">{endpoint}</p> : null}
        <div className="mt-1.5 flex items-center gap-2">
          <div role="progressbar" aria-valuenow={attemptCount} aria-valuemin={0} aria-valuemax={maxAttempts} aria-label={`Delivery attempts ${attemptCount} of ${maxAttempts}`} className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
            <div className={cn("h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", currentStatus === "failed" && "bg-rx-rose", currentStatus === "delivered" && "bg-rx-emerald")} style={{ width: `${progress}%` }} />
          </div>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{progress}%</span>
        </div>
      </div>

      {(signature || receivedAt) ? (
        <dl className="flex flex-col gap-1 px-4">
          {signature ? (
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-xs font-normal text-muted-foreground">signature</dt>
              <dd title={signature} className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">{signature}</dd>
            </div>
          ) : null}
          {receivedAt ? (
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-xs font-normal text-muted-foreground">received</dt>
              <dd className="font-dotmatrix text-xs text-muted-foreground">{receivedAt}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      <div className="flex flex-col gap-2 px-4 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" onClick={redeliver} disabled={!canRedeliver} aria-label="Redeliver webhook">
            {currentStatus === "retrying" ? (
              <CircleNotch size={14} weight="light" aria-hidden="true" className="motion-safe:animate-spin" />
            ) : (
              <ArrowClockwise size={14} weight="light" aria-hidden="true" />
            )}
            {currentStatus === "retrying" ? "Retrying…" : "Redeliver"}
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={copyPayload} aria-label="Copy payload" disabled={!payloadText}>
            {copied ? <Check size={14} weight="light" aria-hidden="true" className="text-rx-emerald" /> : <Copy size={14} weight="light" aria-hidden="true" />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy payload"}</span>
          </Button>
          <span className="flex-1" />
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle payload preview"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Payload
            <CaretDown size={14} weight="light" aria-hidden="true" className={cn("text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)]", open && "rotate-180")} />
          </button>
        </div>
        {open ? (
          payloadText ? (
            <pre className="max-h-48 overflow-auto rounded-lg bg-muted/50 px-3 py-2.5 font-dotmatrix text-xs leading-relaxed break-words whitespace-pre-wrap text-foreground/90">{payloadText}</pre>
          ) : (
            <p className="text-sm font-normal text-muted-foreground">No payload.</p>
          )
        ) : null}
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {currentStatus === "retrying" ? `REDELIVERY ATTEMPT ${attemptCount} IN FLIGHT` : currentStatus === "delivered" ? `DELIVERED ON ATTEMPT ${attemptCount}` : `STATUS ${currentStatus.toUpperCase()} · ${attempts} OF ${maxAttempts} ATTEMPTS USED`}
        </p>
      </div>
    </section>
  )
}

export { WebhookCard }
