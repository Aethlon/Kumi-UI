import * as React from "react"
import { Check, DownloadSimple, FileText, Table } from "@phosphor-icons/react"

import { AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { cn } from "@kumi/utils"
import { runExportVariants, type RunExportVariantProps } from "./run-export.variants"
import type { RunExportFormat, RunExportProps } from "./run-export.types"

function buildPayloads(runId: string): Record<RunExportFormat, string> {
  const csv = [
    "run,step,status,seconds",
    `${runId},1,done,3.1`,
    `${runId},2,done,4.8`,
    `${runId},3,running,0.0`,
  ].join("\n")
  const json = JSON.stringify(
    {
      run: runId,
      exportedFrom: "run-export",
      steps: [
        { step: 1, status: "done", seconds: 3.1 },
        { step: 2, status: "done", seconds: 4.8 },
        { step: 3, status: "running", seconds: 0 },
      ],
    },
    null,
    2,
  )
  return { csv, json }
}

function formatIcon(format: RunExportFormat) {
  return format === "csv" ? (
    <Table size={16} weight="light" aria-hidden />
  ) : (
    <FileText size={16} weight="light" aria-hidden />
  )
}

function RunExport({
  runId = "RUN-0420",
  formats = ["csv", "json"],
  payloads,
  title = "Export run",
  subtitle,
  initialCopyOnExport = true,
  onExport,
  onCopy,
  className,
  variant,
  size,
  ...props
}: RunExportProps & RunExportVariantProps) {
  const [format, setFormat] = React.useState<RunExportFormat>(formats[0] ?? "csv")
  const [copyOnExport, setCopyOnExport] = React.useState(initialCopyOnExport)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  const all = React.useMemo(() => {
    const generated = buildPayloads(runId)
    return { csv: payloads?.csv ?? generated.csv, json: payloads?.json ?? generated.json }
  }, [runId, payloads])

  function choose(next: RunExportFormat) {
    setFormat(next)
    const payload = all[next]
    onExport?.(next, payload)
    if (!copyOnExport) {
      setCopied(false)
      return
    }
    try {
      const pending = typeof navigator !== "undefined" ? navigator.clipboard?.writeText(payload) : undefined
      pending?.catch(() => undefined)
    } catch {
      /* Clipboard unavailable — preview and feedback still update. */
    }
    onCopy?.(next, payload)
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      data-slot="run-export"
      data-format={format}
      aria-label={title}
      className={cn(runExportVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<DownloadSimple size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? runId}
        right={
          <Badge variant="outline" className="font-dotmatrix text-[0.62rem] uppercase">
            {format}
          </Badge>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button size="sm" variant="secondary" />} aria-label="Open export format menu">
            {copied ? (
              <Check size={14} weight="light" aria-hidden className="text-rx-emerald" />
            ) : (
              <DownloadSimple size={14} weight="light" aria-hidden />
            )}
            <span aria-live="polite" className="max-w-36 truncate">
              {copied ? "Copied" : "Export"}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-48 max-w-[calc(100vw-2rem)]">
            {formats.map((entry) => (
              <DropdownMenuItem key={entry} onClick={() => choose(entry)}>
                {formatIcon(entry)}
                <span className="min-w-0 flex-1 truncate">
                  Export as {entry.toUpperCase()}
                </span>
                {format === entry ? (
                  <Check size={14} weight="light" aria-hidden className="text-rx-emerald" />
                ) : null}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <label className="flex min-h-9 cursor-pointer items-center gap-2 text-xs font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground sm:min-h-7">
          <Checkbox
            checked={copyOnExport}
            onCheckedChange={(next) => setCopyOnExport(next === true)}
          />
          Copy payload on export
        </label>
      </div>

      <div className="min-w-0 rounded-lg border border-border/35 bg-background/60 p-2.5">
        <p className="flex items-center justify-between gap-2 font-dotmatrix text-[0.62rem] text-muted-foreground uppercase">
          <span>Preview · {format}</span>
          <span aria-live="polite">{copied ? "COPIED" : copyOnExport ? "READY TO COPY" : "PREVIEW ONLY"}</span>
        </p>
        <pre className="mt-1.5 max-h-32 overflow-auto font-dotmatrix text-[0.65rem] leading-relaxed whitespace-pre text-foreground">
          {all[format]}
        </pre>
      </div>
    </section>
  )
}

export { RunExport }
