import * as React from "react"
import { FileCode } from "@phosphor-icons/react"

import { CheckIcon, CopyIcon, Loader2Icon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { patchViewerVariants, type PatchViewerVariantProps } from "./patch-viewer.variants"
import type { PatchViewerProps, PatchViewerStatus } from "./patch-viewer.types"

type PatchLineKind = "meta" | "hunk" | "add" | "del" | "ctx"

function classify(line: string): PatchLineKind {
  if (
    line.startsWith("diff --git") ||
    line.startsWith("index ") ||
    line.startsWith("---") ||
    line.startsWith("+++")
  ) {
    return "meta"
  }
  if (line.startsWith("@@")) return "hunk"
  if (line.startsWith("+")) return "add"
  if (line.startsWith("-")) return "del"
  return "ctx"
}

const STATUS_META: Record<PatchViewerStatus, { label: string; badgeClass: string }> = {
  ready: { label: "Ready", badgeClass: "bg-muted/60" },
  applying: { label: "Applying…", badgeClass: "bg-muted/60" },
  applied: { label: "Applied", badgeClass: "bg-rx-emerald/15" },
  failed: { label: "Failed", badgeClass: "bg-rx-rose/15" },
}

function PatchViewer({
  patch,
  title = "Patch",
  status,
  defaultStatus = "ready",
  onApply,
  onCopy,
  showCopy = true,
  wrap = false,
  variant,
  density,
  className,
  ...props
}: PatchViewerProps & PatchViewerVariantProps) {
  const [internalStatus, setInternalStatus] = React.useState<PatchViewerStatus>(defaultStatus)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const current = status !== undefined ? status : internalStatus
  const compact = density === "compact"

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const lines = patch.replace(/\n$/, "").split("\n").filter((line) => line.length > 0 || patch.length === 0)
  const fileCount = lines.filter((line) => line.startsWith("diff --git")).length || lines.filter((line) => line.startsWith("+++")).length
  const added = lines.filter((line) => line.startsWith("+") && !line.startsWith("+++")).length
  const removed = lines.filter((line) => line.startsWith("-") && !line.startsWith("---")).length

  async function copy() {
    try {
      await navigator.clipboard?.writeText(patch)
    } catch {
      /* clipboard unavailable — the callback still fires */
    }
    onCopy?.(patch)
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  async function apply() {
    if (current === "applying" || current === "applied") return
    if (status === undefined) setInternalStatus("applying")
    try {
      await onApply?.()
      if (status === undefined) setInternalStatus("applied")
    } catch {
      if (status === undefined) setInternalStatus("failed")
    }
  }

  const meta = STATUS_META[current]

  return (
    <div data-slot="patch-viewer" data-status={current} className={cn(patchViewerVariants({ variant, density }), className)} {...props}>
      <div className="flex min-w-0 items-center gap-2.5 border-b border-border/35 px-4 py-2.5">
        <FileCode size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{title}</span>
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground sm:block">
          {fileCount} {fileCount === 1 ? "file" : "files"} · +{added} −{removed}
        </span>
        {showCopy ? (
          <Button type="button" variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : "Copy patch"} onClick={copy}>
            {copied ? <CheckIcon key="copied" size={14} className="text-rx-emerald s02-check-pop motion-reduce:animate-none" /> : <CopyIcon key="copy" size={14} />}
          </Button>
        ) : null}
      </div>

      <div className="max-h-80 overflow-auto overscroll-contain">
        <div
          aria-label={`Patch: ${title}`}
          className={cn("py-2 font-dotmatrix text-xs leading-relaxed", wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre")}
        >
          {lines.map((line, index) => {
            const kind = classify(line)
            return (
              <div
                key={index}
                data-kind={kind}
                className={cn(
                  "px-3 transition-colors duration-150 ease-[var(--ease-snappy)]",
                  compact ? "py-px" : "py-0.5",
                  kind === "meta" && "text-muted-foreground",
                  kind === "hunk" && "bg-muted/60 text-muted-foreground",
                  kind === "add" && "bg-rx-emerald/10 text-foreground",
                  kind === "del" && "bg-rx-rose/10 text-foreground",
                  kind === "ctx" && "text-muted-foreground",
                )}
              >
                {line || " "}
              </div>
            )
          })}
          {patch === "" ? <div className="px-3 py-2 text-muted-foreground">Empty patch.</div> : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border/35 px-4 py-2.5">
        <Badge variant="outline" className={cn("font-dotmatrix text-[0.65rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", meta.badgeClass)}>
          <span key={current} className="s02-pop-in inline-flex items-center gap-1 motion-reduce:animate-none">
            {current === "applying" ? (
              <Loader2Icon size={12} aria-hidden className="animate-spin motion-reduce:animate-none" />
            ) : current === "applied" ? (
              <CheckIcon size={12} aria-hidden className="text-rx-emerald" />
            ) : null}
            {meta.label}
          </span>
        </Badge>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">
          <span key={current} className="s02-pop-in inline-block motion-reduce:animate-none">
            {current === "failed" ? "Patch did not apply cleanly." : current === "applied" ? "Patch is live." : ""}
          </span>
        </span>
        <Button
          type="button"
          size="sm"
          variant={current === "failed" ? "destructive" : "default"}
          className="ml-auto"
          disabled={current === "applying" || current === "applied"}
          onClick={apply}
        >
          <span key={current} className="s02-pop-in inline-block motion-reduce:animate-none">
            {current === "applying" ? "Applying…" : current === "applied" ? "Applied" : current === "failed" ? "Retry apply" : "Apply patch"}
          </span>
        </Button>
      </div>
    </div>
  )
}

export { PatchViewer }
