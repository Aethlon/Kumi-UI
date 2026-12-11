import { Badge } from "../badge/badge"
import { InfoIcon, OctagonXIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type DiagnosticSeverity = "error" | "warning" | "info"

interface Diagnostic {
  message: string
  severity: DiagnosticSeverity
  file?: string
  line?: number
}

function SeverityGlyph({ severity }: { severity: DiagnosticSeverity }) {
  if (severity === "error") return <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
  if (severity === "warning") return <TriangleAlertIcon className="size-4 shrink-0 text-rx-amber" />
  return <InfoIcon className="size-4 shrink-0 text-rx-sky" />
}

function DiagnosticsPanel({
  diagnostics,
  title = "Diagnostics",
  className,
}: {
  diagnostics: Diagnostic[]
  title?: string
  className?: string
}) {
  const errors = diagnostics.filter((d) => d.severity === "error").length
  const warnings = diagnostics.filter((d) => d.severity === "warning").length

  return (
    <div
      data-slot="diagnostics-panel"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in", className)}
    >
      <div className="flex items-center gap-2">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="ml-auto flex gap-1.5">
          {errors > 0 ? (
            <Badge className="bg-rx-rose/10 font-dotmatrix text-[0.6rem] text-rx-rose">{errors} ERRORS</Badge>
          ) : null}
          {warnings > 0 ? (
            <Badge className="bg-rx-amber/10 font-dotmatrix text-[0.6rem] text-rx-amber">{warnings} WARNINGS</Badge>
          ) : null}
          {errors === 0 && warnings === 0 ? (
            <Badge className="bg-brand/10 font-dotmatrix text-[0.6rem] text-brand">CLEAN</Badge>
          ) : null}
        </span>
      </div>
      <ul className="s02-list-in grid gap-2">
        {diagnostics.map((diagnostic, index) => (
          <li key={index} className="flex min-w-0 items-center gap-2.5 text-sm transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
            <SeverityGlyph severity={diagnostic.severity} />
            <span className="min-w-0 flex-1 truncate font-normal text-foreground" title={diagnostic.message}>
              <span className="sr-only">{diagnostic.severity}: </span>{diagnostic.message}
            </span>
            {diagnostic.file ? (
              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                {diagnostic.file}{diagnostic.line ? `:${diagnostic.line}` : ""}
              </span>
            ) : null}
          </li>
        ))}
        {diagnostics.length === 0 ? (
          <li className="py-2 text-sm font-normal text-muted-foreground">No diagnostics.</li>
        ) : null}
      </ul>
    </div>
  )
}

export { DiagnosticsPanel }
export type { Diagnostic, DiagnosticSeverity }
