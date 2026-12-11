import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  BookmarkSimpleIcon as BookmarkSimple,
  CheckIcon as Check,
  Loader2Icon as CircleNotch,
} from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { checkpointDetailVariants } from "./checkpoint-detail.variants"
import type { CheckpointDetailProps } from "./checkpoint-detail.types"

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?"
}

function CheckpointDetail({ checkpoint, title, restoring, onRestore, density = "comfortable", className }: CheckpointDetailProps) {
  const [internalRestoring, setInternalRestoring] = React.useState(false)
  const [restoredId, setRestoredId] = React.useState<string | null>(null)
  const timerRef = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const isRestoring = restoring ?? internalRestoring
  const isRestored = checkpoint !== null && (checkpoint.status === "restored" || restoredId === checkpoint.id)

  function restore() {
    if (!checkpoint || isRestoring || isRestored) return
    if (restoring === undefined) setInternalRestoring(true)
    onRestore?.(checkpoint.id)
    timerRef.current = window.setTimeout(() => {
      if (restoring === undefined) setInternalRestoring(false)
      setRestoredId(checkpoint.id)
    }, 800)
  }

  if (!checkpoint) {
    return (
      <AgentSurface data-slot="checkpoint-detail" data-state="empty" aria-label={title ?? "Checkpoint detail"} className={cn(checkpointDetailVariants({ density }), className)}>
        <div className="s02-reveal flex flex-col items-center gap-2 px-3 py-8 text-center">
          <BookmarkSimple size={20} weight="light" aria-hidden className="text-muted-foreground" />
          <p className="text-sm font-normal text-foreground">No checkpoint selected</p>
          <p className="text-xs font-normal text-muted-foreground">Select a checkpoint to inspect its snapshot.</p>
        </div>
      </AgentSurface>
    )
  }

  return (
    <AgentSurface
      data-slot="checkpoint-detail"
      data-state={isRestored ? "restored" : isRestoring ? "restoring" : "saved"}
      aria-label={title ?? checkpoint.label}
      className={cn(checkpointDetailVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={<BookmarkSimple size={16} weight="light" aria-hidden className="text-foreground" />}
        title={checkpoint.label}
        subtitle={checkpoint.note}
        right={
          <Badge
            variant="outline"
            data-slot="checkpoint-state-badge"
            className={cn(
              "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isRestored && "border-rx-emerald/30 bg-rx-emerald/12 text-rx-emerald",
            )}
          >
            {isRestored ? "RESTORED" : "SAVED"}
          </Badge>
        }
      />
      <AgentTelemetryStrip
        cells={[
          { label: "Checkpoint", value: checkpoint.id },
          { label: "Time", value: checkpoint.time },
          ...(checkpoint.step !== undefined ? [{ label: "Step", value: checkpoint.step }] : []),
          ...(checkpoint.branch ? [{ label: "Branch", value: checkpoint.branch }] : []),
          ...(checkpoint.filesChanged !== undefined ? [{ label: "Files", value: checkpoint.filesChanged }] : []),
          ...(checkpoint.tokens ? [{ label: "Tokens", value: checkpoint.tokens }] : []),
        ]}
      />
      {checkpoint.author ? (
        <div className="flex items-center gap-2.5">
          <Avatar size="sm">
            <AvatarFallback>{initials(checkpoint.author)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{checkpoint.author}</p>
            {checkpoint.authorRole ? <p className="truncate text-xs font-normal text-muted-foreground">{checkpoint.authorRole}</p> : null}
          </div>
        </div>
      ) : null}
      <Button
        onClick={restore}
        disabled={isRestoring || isRestored}
        aria-busy={isRestoring}
        className="min-h-11 gap-1.5 sm:min-h-8"
      >
        {isRestoring ? (
          <><CircleNotch size={16} weight="light" aria-hidden className="motion-safe:animate-spin" />Restoring…</>
        ) : isRestored ? (
          <><Check size={16} weight="light" aria-hidden className="s02-check-pop" />Restored</>
        ) : (
          <><ArrowCounterClockwise size={16} weight="light" aria-hidden />Restore checkpoint</>
        )}
      </Button>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)]">
        {isRestored ? `Run restored to ${checkpoint.id}` : isRestoring ? `Restoring ${checkpoint.id}…` : `Snapshot ${checkpoint.id} is recoverable`}
      </p>
    </AgentSurface>
  )
}

export { CheckpointDetail }
