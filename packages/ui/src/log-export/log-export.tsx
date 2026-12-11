import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  DownloadSimpleIcon as DownloadSimple,
} from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { logExportVariants, type LogExportVariantProps } from "./log-export.variants"
import type { LogExportProps } from "./log-export.types"

/*
 * LogExport — copy/download actions for a log payload. Copy goes to
 * the clipboard with a brief Copied morph; download writes the same
 * text to a file anchor. Both callbacks fire regardless of browser
 * capability so parents can audit or mirror the export themselves.
 */
function LogExport({
  text,
  filename = "logs.txt",
  contentType = "text/plain;charset=utf-8",
  copyLabel = "Copy logs",
  copiedLabel = "Copied",
  downloadLabel = "Download",
  onCopy,
  onDownload,
  disabled = false,
  variant,
  size,
  className,
  ...props
}: LogExportProps & LogExportVariantProps) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  const isDisabled = disabled || text.length === 0

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* clipboard unavailable — the callback still reports the attempt */
    }
    onCopy?.(text)
    setCopied(true)
  }

  function handleDownload() {
    onDownload?.(text, filename)
    try {
      const blob = new Blob([text], { type: contentType })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement("a")
      anchor.href = url
      anchor.download = filename
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
    } catch {
      /* download APIs unavailable (e.g. jsdom) — onDownload already fired */
    }
  }

  return (
    <div
      data-slot="log-export"
      data-copied={copied || undefined}
      role="group"
      aria-label="Export logs"
      className={cn(logExportVariants({ variant, size }), className)}
      {...props}
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={handleCopy}
        disabled={isDisabled}
        aria-label={copied ? copiedLabel : copyLabel}
        className="min-h-11"
      >
        <span key={copied ? "copied" : "copy"} className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none">
          {copied ? (
            <Check aria-hidden size={14} weight="light" data-icon="inline-start" className="text-rx-emerald" />
          ) : (
            <Copy aria-hidden size={14} weight="light" data-icon="inline-start" />
          )}
          {copied ? copiedLabel : copyLabel}
        </span>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="secondary"
        onClick={handleDownload}
        disabled={isDisabled}
        className="min-h-11"
      >
        <DownloadSimple aria-hidden size={14} weight="light" data-icon="inline-start" />
        {downloadLabel}
      </Button>
    </div>
  )
}

export { LogExport }
