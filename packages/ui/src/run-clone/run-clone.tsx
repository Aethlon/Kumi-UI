import * as React from "react"
import { Check, CopySimple, X } from "@phosphor-icons/react"

import { AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"
import { runCloneVariants, type RunCloneVariantProps } from "./run-clone.variants"
import type { RunCloneProps } from "./run-clone.types"

type ClonePhase = "idle" | "confirming" | "cloned"

function RunClone({
  runId = "RUN-0420",
  title = "Clone run",
  subtitle,
  initialName,
  disabled = false,
  onClone,
  onCancel,
  className,
  variant,
  size,
  ...props
}: RunCloneProps & RunCloneVariantProps) {
  const [phase, setPhase] = React.useState<ClonePhase>("idle")
  const [name, setName] = React.useState(initialName ?? `${runId} copy`)
  const [clonedName, setClonedName] = React.useState<string | null>(null)
  const cleanName = name.trim()

  function confirmClone() {
    if (!cleanName) return
    setClonedName(cleanName)
    setPhase("cloned")
    onClone?.(cleanName)
  }

  function cancel() {
    setPhase("idle")
    setName(initialName ?? `${runId} copy`)
    onCancel?.()
  }

  return (
    <section
      data-slot="run-clone"
      data-phase={phase}
      aria-label={title}
      className={cn(runCloneVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<CopySimple size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? runId}
        right={
          phase === "cloned" ? (
            <Badge variant="outline" className="font-dotmatrix text-[0.62rem] text-rx-emerald">
              CLONED
            </Badge>
          ) : (
            <Badge variant="outline" className="font-dotmatrix text-[0.62rem]">
              SOURCE
            </Badge>
          )
        }
      />

      {phase === "idle" ? (
        <div className="flex flex-wrap items-center gap-2">
          <p className="min-w-0 flex-1 text-sm font-normal text-muted-foreground">
            Duplicate this run with its prompt, tools and settings.
          </p>
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            onClick={() => setPhase("confirming")}
            className="min-h-9 gap-1.5 sm:min-h-7"
          >
            <CopySimple size={14} weight="light" aria-hidden />
            Clone run
          </Button>
        </div>
      ) : null}

      {phase === "confirming" ? (
        <form
          data-slot="run-clone-confirm"
          onSubmit={(event) => {
            event.preventDefault()
            confirmClone()
          }}
          className="flex min-w-0 flex-col gap-2 rounded-lg border border-border/35 bg-muted/35 p-3"
        >
          <p className="text-sm font-normal text-foreground">
            Clone <span className="font-dotmatrix text-[0.72rem]">{runId}</span> as:
          </p>
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-label="Clone name"
              placeholder={`${runId} copy`}
              className="min-w-0 flex-1"
            />
            <div className="flex shrink-0 items-center gap-1.5">
              <Button type="submit" size="sm" disabled={!cleanName || disabled} className="min-h-9 gap-1.5 sm:min-h-7">
                <Check size={14} weight="light" aria-hidden />
                Confirm clone
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={cancel}
                className="min-h-9 gap-1.5 sm:min-h-7"
              >
                <X size={14} weight="light" aria-hidden />
                Cancel
              </Button>
            </div>
          </div>
        </form>
      ) : null}

      {phase === "cloned" ? (
        <div aria-live="polite" className="flex flex-wrap items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
            Cloned as <span className="font-dotmatrix text-[0.72rem]">{clonedName}</span>
          </p>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled}
            onClick={() => {
              setPhase("confirming")
              setClonedName(null)
            }}
            className="min-h-9 gap-1.5 sm:min-h-7"
          >
            <CopySimple size={14} weight="light" aria-hidden />
            Clone again
          </Button>
        </div>
      ) : null}
    </section>
  )
}

export { RunClone }
