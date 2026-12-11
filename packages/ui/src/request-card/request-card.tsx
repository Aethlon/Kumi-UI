import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
  CopyIcon as Copy,
  LinkIcon as Link,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { requestCardVariants, type RequestCardVariantProps } from "./request-card.variants"
import type { RequestCardHeader, RequestCardProps } from "./request-card.types"

const METHOD_TONE: Record<string, string> = {
  GET: "bg-rx-emerald/10 text-rx-emerald",
  POST: "bg-rx-sky/10 text-rx-sky",
  PUT: "bg-rx-amber/10 text-rx-amber",
  PATCH: "bg-rx-violet/10 text-rx-violet",
  DELETE: "bg-rx-rose/10 text-rx-rose",
}
function methodTone(method: string) { return METHOD_TONE[method.toUpperCase()] ?? "bg-muted text-muted-foreground" }

function normalizeHeaders(headers: RequestCardProps["headers"]): RequestCardHeader[] {
  if (!headers) return []
  if (Array.isArray(headers)) return headers
  return Object.entries(headers).map(([name, value]) => ({ name, value }))
}

function RequestCard({
  title = "Request",
  method,
  url,
  headers,
  body,
  queryParams,
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  onCopy,
  className,
  variant,
  size = "md",
  ...props
}: RequestCardProps & RequestCardVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const setOpen = (next: boolean) => {
    setInternalOpen(next)
    onOpenChange?.(next)
  }
  const [copied, setCopied] = React.useState(false)
  const copyTimer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  const entries = React.useMemo(() => normalizeHeaders(headers), [headers])
  const queryEntries = queryParams ? Object.entries(queryParams) : []

  async function copyUrl() {
    onCopy?.(url)
    try { await navigator.clipboard?.writeText(url) } catch { /* ignore */ }
    setCopied(true)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section data-slot="request-card" aria-label={title} className={cn(requestCardVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Link size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="text-sm font-normal text-foreground">{title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">{entries.length} HEADERS</span>
        <span className="flex-1" />
        <Button type="button" variant="ghost" size="sm" className="min-h-11" onClick={copyUrl} aria-label="Copy request URL">
          {copied ? <Check size={14} weight="light" aria-hidden="true" className="text-rx-emerald" /> : <Copy size={14} weight="light" aria-hidden="true" />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy URL"}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-start gap-2 px-4">
        <span className={cn("shrink-0 rounded-md px-2 py-1 font-dotmatrix text-xs", methodTone(method))}>{method.toUpperCase()}</span>
        <span title={url} className="min-w-0 flex-1 font-dotmatrix text-xs break-all text-foreground">{url}</span>
      </div>

      <div className="px-4">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm font-normal text-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          <span className="flex-1">Headers &amp; body</span>
          <CaretDown size={14} weight="light" aria-hidden="true" className={cn("shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)]", open && "rotate-180")} />
        </button>
        <div
          data-open={open ? "true" : "false"}
          className={cn(
            "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-3 pt-1.5 pb-3.5">
            {queryEntries.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {queryEntries.map(([k, v]) => (
                  <span key={k} className="rounded-md bg-muted px-2 py-0.5 font-dotmatrix text-xs text-muted-foreground">{k}={v}</span>
                ))}
              </div>
            ) : null}
            {entries.length === 0 ? (
              <p className="text-sm font-normal text-muted-foreground">No headers.</p>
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
            {body ? (
              <div className="flex flex-col gap-1.5">
                <p className="font-dotmatrix text-xs text-muted-foreground">BODY</p>
                <pre className="max-h-48 overflow-auto overscroll-contain rounded-lg bg-muted/50 px-3 py-2.5 font-dotmatrix text-xs leading-relaxed break-words whitespace-pre-wrap text-foreground/90">{body}</pre>
              </div>
            ) : null}
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { RequestCard }
