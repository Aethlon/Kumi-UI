import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  GlobeIcon as Globe,
  SearchIcon as MagnifyingGlass,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { networkPanelVariants, type NetworkPanelVariantProps } from "./network-panel.variants"
import type { NetworkPanelProps, NetworkPanelRequest } from "./network-panel.types"

const METHOD_TONE: Record<string, string> = {
  GET: "bg-rx-emerald/10 text-rx-emerald",
  POST: "bg-rx-sky/10 text-rx-sky",
  PUT: "bg-rx-amber/10 text-rx-amber",
  PATCH: "bg-rx-violet/10 text-rx-violet",
  DELETE: "bg-rx-rose/10 text-rx-rose",
}
function methodTone(method: string) { return METHOD_TONE[method.toUpperCase()] ?? "bg-muted text-muted-foreground" }
function statusTone(status: number) {
  if (status >= 200 && status < 300) return "text-rx-emerald"
  if (status >= 300 && status < 400) return "text-rx-sky"
  if (status >= 400 && status < 500) return "text-rx-amber"
  if (status >= 500) return "text-rx-rose"
  return "text-muted-foreground"
}
function formatDuration(ms: number) { return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms` }
function formatSize(bytes?: number) {
  if (bytes === undefined) return "—"
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

function NetworkPanel({
  title = "Network",
  requests = [],
  emptyLabel = "No requests captured.",
  searchPlaceholder = "Filter by URL or status…",
  selectedId,
  onSelectRequest,
  onClear,
  onCopyUrl,
  className,
  variant,
  size = "md",
  ...props
}: NetworkPanelProps & NetworkPanelVariantProps) {
  const [query, setQuery] = React.useState("")
  const [method, setMethod] = React.useState("ALL")
  const [selected, setSelected] = React.useState<string | undefined>(selectedId)
  const [copiedId, setCopiedId] = React.useState<string | undefined>(undefined)
  const copyTimer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  const methods = React.useMemo(() => {
    const order = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]
    const present = new Set(requests.map((r) => r.method.toUpperCase()))
    return ["ALL", ...order.filter((m) => present.has(m)), ...Array.from(present).filter((m) => !order.includes(m)).sort()]
  }, [requests])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return requests.filter((r) => {
      if (method !== "ALL" && r.method.toUpperCase() !== method) return false
      if (!q) return true
      return r.url.toLowerCase().includes(q) || String(r.status).includes(q)
    })
  }, [requests, query, method])

  const avgMs = requests.length ? Math.round(requests.reduce((a, r) => a + r.durationMs, 0) / requests.length) : 0

  async function copyUrl(id: string, url: string, req: NetworkPanelRequest) {
    onCopyUrl?.(req)
    try { await navigator.clipboard?.writeText(url) } catch { /* ignore */ }
    setCopiedId(id)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedId(undefined), 1600)
  }

  return (
    <div data-slot="network-panel" className={cn(networkPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Globe size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">{requests.length} REQUESTS</span>
        {onClear ? (
          <Button type="button" variant="ghost" size="sm" onClick={onClear} aria-label="Clear requests">
            <Trash size={14} weight="light" aria-hidden="true" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-4">
        <div className="relative">
          <MagnifyingGlass size={14} weight="light" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label="Filter requests" className="min-h-11 pl-8 sm:min-h-9" />
        </div>
        <div role="group" aria-label="Filter by method" className="flex flex-wrap gap-1.5">
          {methods.map((m) => (
            <Button
              key={m}
              type="button"
              size="xs"
              variant={method === m ? "default" : "ghost"}
              aria-pressed={method === m}
              onClick={() => setMethod(m)}
              className="font-dotmatrix text-xs"
            >
              {m}
            </Button>
          ))}
        </div>
      </div>

      <div className="px-3 pb-1">
        <div className="max-h-80 overflow-auto overscroll-contain rounded-lg border border-border/35 bg-background/60">
          {filtered.length === 0 ? (
            <p className="px-3 py-4 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border/35">
                  <th scope="col" className="px-3 py-2 text-left text-xs font-normal text-muted-foreground">Method</th>
                  <th scope="col" className="px-3 py-2 text-left text-xs font-normal text-muted-foreground">URL</th>
                  <th scope="col" className="px-3 py-2 text-right text-xs font-normal text-muted-foreground">Status</th>
                  <th scope="col" className="px-3 py-2 text-right text-xs font-normal text-muted-foreground">Time</th>
                  <th scope="col" className="px-3 py-2 text-right text-xs font-normal text-muted-foreground">Size</th>
                  <th scope="col" className="px-2 py-2 text-right text-xs font-normal text-muted-foreground"><span className="sr-only">Copy URL</span></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((req) => {
                  const isSelected = selected === req.id
                  return (
                    <tr
                      key={req.id}
                      tabIndex={0}
                      data-selected={isSelected || undefined}
                      onClick={() => { setSelected(req.id); onSelectRequest?.(req) }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          setSelected(req.id); onSelectRequest?.(req)
                        }
                      }}
                      aria-selected={isSelected}
                      className={cn(
                        "cursor-pointer border-b border-border/25 transition-colors duration-150 ease-[var(--ease-snappy)] outline-none last:border-b-0 hover:bg-accent/70 focus-visible:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset motion-reduce:transition-none",
                        isSelected && "bg-accent/80",
                      )}
                    >
                      <td className="px-3 py-2 whitespace-nowrap">
                        <span className={cn("inline-flex rounded-md px-1.5 py-0.5 font-dotmatrix text-xs", methodTone(req.method))}>{req.method.toUpperCase()}</span>
                      </td>
                      <td className="max-w-36 px-3 py-2 sm:max-w-56">
                        <span title={req.url} className="block truncate font-dotmatrix text-xs text-foreground/90">{req.url}</span>
                        {req.startedAt ? <span className="block font-dotmatrix text-xs text-muted-foreground">{req.startedAt}</span> : null}
                      </td>
                      <td className={cn("px-3 py-2 text-right font-dotmatrix text-xs whitespace-nowrap", statusTone(req.status))}>{req.status}</td>
                      <td className="px-3 py-2 text-right font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">{formatDuration(req.durationMs)}</td>
                      <td className="px-3 py-2 text-right font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">{formatSize(req.sizeBytes)}</td>
                      <td className="px-2 py-1.5 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label={`Copy URL ${req.url}`}
                          onClick={(e) => { e.stopPropagation(); void copyUrl(req.id, req.url, req) }}
                        >
                          {copiedId === req.id
                            ? <Check key="copied" size={13} weight="light" aria-hidden="true" className="text-rx-emerald s02-check-pop motion-reduce:animate-none" />
                            : <Copy key="copy" size={13} weight="light" aria-hidden="true" />}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <p aria-live="polite" className="px-4 pb-3.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={`${filtered.length}/${avgMs}/${selected ?? ""}`} className="s02-pop-in inline-block motion-reduce:animate-none">
          {filtered.length} SHOWN / AVG {avgMs} MS
          {selected ? ` · SELECTED ${selected}` : ""}
        </span>
      </p>
    </div>
  )
}

export { NetworkPanel }
