import * as React from "react"
import { CheckIcon as Check, CircleCheckIcon as CheckCircle, CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { responseCardVariants, type ResponseCardVariantProps } from "./response-card.variants"
import type { ResponseCardHeader, ResponseCardProps, ResponseCardTab } from "./response-card.types"

function statusBadge(status: number) {
  if (status >= 200 && status < 300) return "bg-rx-emerald/10 text-rx-emerald"
  if (status >= 300 && status < 400) return "bg-rx-sky/10 text-rx-sky"
  if (status >= 400 && status < 500) return "bg-rx-amber/10 text-rx-amber"
  if (status >= 500) return "bg-rx-rose/10 text-rx-rose"
  return "bg-muted text-muted-foreground"
}
function statusIconTone(status: number) {
  if (status >= 200 && status < 300) return "text-rx-emerald"
  if (status >= 400) return "text-rx-rose"
  return "text-muted-foreground"
}
function formatDuration(ms?: number) {
  if (ms === undefined) return null
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`
}
function formatSize(bytes?: number) {
  if (bytes === undefined) return null
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}
function normalizeHeaders(headers: ResponseCardProps["headers"]): ResponseCardHeader[] {
  if (!headers) return []
  if (Array.isArray(headers)) return headers
  return Object.entries(headers).map(([name, value]) => ({ name, value }))
}

function ResponseCard({
  title = "Response",
  status,
  statusText,
  headers,
  body,
  durationMs,
  sizeBytes,
  defaultTab = "body",
  emptyBodyLabel = "No response body.",
  onCopy,
  className,
  variant,
  size = "md",
  ...props
}: ResponseCardProps & ResponseCardVariantProps) {
  const [tab, setTab] = React.useState<ResponseCardTab>(defaultTab)
  const [copied, setCopied] = React.useState(false)
  const copyTimer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  const entries = React.useMemo(() => normalizeHeaders(headers), [headers])
  const duration = formatDuration(durationMs)
  const sizeLabel = formatSize(sizeBytes)
  const copyText = body ?? entries.map((h) => `${h.name}: ${h.value}`).join("\n")

  async function copyBody() {
    onCopy?.(copyText)
    try { await navigator.clipboard?.writeText(copyText) } catch { /* ignore */ }
    setCopied(true)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section data-slot="response-card" aria-label={title} className={cn(responseCardVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <CheckCircle size={16} weight="light" aria-hidden="true" className={cn("shrink-0", statusIconTone(status))} />
        <span className="text-sm font-normal text-foreground">{title}</span>
        <span className={cn("rounded-md px-2 py-0.5 font-dotmatrix text-xs", statusBadge(status))}>
          {status}{statusText ? ` ${statusText}` : ""}
        </span>
        {duration ? <span className="font-dotmatrix text-xs text-muted-foreground">{duration.toUpperCase()}</span> : null}
        {sizeLabel ? <span className="font-dotmatrix text-xs text-muted-foreground">{sizeLabel}</span> : null}
        <span className="flex-1" />
        <Button type="button" variant="ghost" size="sm" className="min-h-11" onClick={copyBody} aria-label="Copy response body" disabled={!copyText}>
          {copied ? <Check size={14} weight="light" aria-hidden="true" className="text-rx-emerald" /> : <Copy size={14} weight="light" aria-hidden="true" />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy body"}</span>
        </Button>
      </div>

      <div className="px-4">
        <div role="group" aria-label="Response view" className="flex gap-1.5">
          <Button type="button" size="xs" variant={tab === "body" ? "default" : "ghost"} aria-pressed={tab === "body"} onClick={() => setTab("body")} className="min-h-11 px-2.5 font-dotmatrix text-xs active:scale-[0.98] motion-reduce:active:scale-100">Body</Button>
          <Button type="button" size="xs" variant={tab === "headers" ? "default" : "ghost"} aria-pressed={tab === "headers"} onClick={() => setTab("headers")} className="min-h-11 px-2.5 font-dotmatrix text-xs active:scale-[0.98] motion-reduce:active:scale-100">Headers</Button>
        </div>
      </div>

      <div key={tab} data-tab={tab} className="animate-[s02-fade-in_200ms_var(--ease-smooth)_both] px-4 pb-4 motion-reduce:animate-none">
        {tab === "body" ? (
          body ? (
            <pre className="max-h-56 overflow-auto overscroll-contain rounded-lg bg-muted/50 px-3 py-2.5 font-dotmatrix text-xs leading-relaxed break-words whitespace-pre-wrap text-foreground/90">{body}</pre>
          ) : (
            <p className="rounded-lg border border-border/35 bg-background/60 px-3 py-2.5 text-sm font-normal text-muted-foreground">{emptyBodyLabel}</p>
          )
        ) : entries.length === 0 ? (
          <p className="rounded-lg border border-border/35 bg-background/60 px-3 py-2.5 text-sm font-normal text-muted-foreground">No response headers.</p>
        ) : (
          <dl className="flex flex-col gap-1.5 rounded-lg border border-border/35 bg-background/60 px-3 py-2.5">
            {entries.map((h) => (
              <div key={h.name} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <dt className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{h.name}</dt>
                <dd title={h.value} className="min-w-0 font-dotmatrix text-xs break-all text-foreground/90 sm:text-right">{h.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export { ResponseCard }
