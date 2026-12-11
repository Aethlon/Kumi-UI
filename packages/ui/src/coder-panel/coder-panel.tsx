import {
  ArrowRightIcon as ArrowRight,
  CodeIcon as Code,
  FileCodeIcon as FileCode,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { coderPanelVariants, type CoderPanelVariantProps } from "./coder-panel.variants"
import type { CoderFileStatus, CoderPanelProps } from "./coder-panel.types"

const PILL_MAP: Record<CoderFileStatus, { pill: AgentPillStatus; label: string }> = {
  pending: { pill: "idle", label: "Pending" },
  running: { pill: "running", label: "Editing" },
  done: { pill: "done", label: "Applied" },
  failed: { pill: "failed", label: "Failed" },
}

function CoderPanel({
  title = "Code changes",
  subtitle,
  files,
  onAdvanceFile,
  variant,
  size,
  className,
}: CoderPanelProps & CoderPanelVariantProps) {
  const applied = files.filter((f) => f.status === "done").length
  const additions = files.reduce((sum, f) => sum + f.additions, 0)
  const deletions = files.reduce((sum, f) => sum + f.deletions, 0)
  const percent = files.length > 0 ? Math.round((applied / files.length) * 100) : 0
  const aggregate: AgentPillStatus = files.some((f) => f.status === "failed")
    ? "failed"
    : files.some((f) => f.status === "running")
      ? "running"
      : files.length > 0 && applied === files.length
        ? "done"
        : "idle"

  return (
    <AgentSurface
      data-slot="coder-panel"
      aria-label={title}
      className={cn(coderPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Code size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={aggregate}
            className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          />
        }
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Files", value: files.length },
          { label: "Applied", value: applied },
          { label: "Additions", value: `+${additions}` },
          { label: "Deletions", value: `-${deletions}` },
        ]}
      />

      <Progress value={percent} aria-label={`${applied} of ${files.length} files applied`} />

      {files.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No file edits yet.</p>
      ) : (
        <ul className="grid gap-1.5 overscroll-contain">
          {files.map((file, index) => {
            const mapped = PILL_MAP[file.status]
            return (
              <li
                key={file.id}
                data-status={file.status}
                style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                className="s02-reveal flex min-w-0 flex-col gap-1 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <FileCode
                    size={14}
                    weight="light"
                    aria-hidden
                    className="shrink-0 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]"
                  />
                  <p className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
                    {file.path}
                  </p>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums">
                    <span className="text-rx-emerald">+{file.additions}</span>{" "}
                    <span className="text-rx-rose">-{file.deletions}</span>
                  </span>
                  <AgentStatusPill
                    status={mapped.pill}
                    label={mapped.label}
                    className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  {onAdvanceFile ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance file ${file.path}`}
                      onClick={() => onAdvanceFile(file.id)}
                      className="size-11 shrink-0 active:scale-[0.96] sm:size-6"
                    >
                      <ArrowRight size={12} weight="light" aria-hidden />
                    </Button>
                  ) : null}
                </div>
                {file.summary ? (
                  <p className="truncate pl-6 text-xs font-normal text-muted-foreground">
                    {file.summary}
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { CoderPanel }
