import * as React from "react"
import { CheckIcon as Check, Loader2Icon as CircleNotch, PlusIcon as Plus } from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { SpawnButtonProps, SpawnButtonState } from "./spawn-button.types"
import { spawnButtonVariants, type SpawnButtonVariantProps } from "./spawn-button.variants"

function SpawnButton({
  state,
  label = "Spawn subagent",
  spawningLabel = "Spawning…",
  spawnedLabel = "Spawned",
  onSpawn,
  disabled,
  className,
  variant = "default",
  size = "md",
  type = "button",
  ...props
}: SpawnButtonProps & SpawnButtonVariantProps) {
  const [internalState, setInternalState] = React.useState<SpawnButtonState>("idle")
  const current = state ?? internalState
  const spawning = current === "spawning"

  const handleClick = () => {
    if (spawning) return
    if (state === undefined) setInternalState("spawning")
    const result = onSpawn?.()
    if (state === undefined) {
      if (result && typeof (result as Promise<void>).then === "function") {
        void (result as Promise<void>).then(() => setInternalState("spawned"))
      }
    }
  }

  return (
    <Button
      type={type}
      data-slot="spawn-button"
      data-state={current}
      aria-busy={spawning || undefined}
      disabled={disabled || spawning}
      onClick={handleClick}
      variant={variant === "default" ? "default" : variant === "outline" ? "secondary" : "ghost"}
      size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
      className={cn(
        spawnButtonVariants({ variant, size }),
        "min-h-11 active:scale-[0.98] motion-reduce:transition-none sm:min-h-8",
        className,
      )}
      {...props}
    >
      <span
        key={`icon-${current}`}
        data-icon="inline-start"
        data-motion="state"
        aria-hidden
        className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
      >
        {current === "idle" ? (
          <Plus weight="light" className="text-foreground" />
        ) : current === "spawning" ? (
          <CircleNotch weight="light" className="motion-safe:animate-spin text-rx-sky" />
        ) : (
          <Check weight="light" className="s02-check-pop text-rx-emerald" />
        )}
      </span>
      <span
        key={`label-${current}`}
        className="inline-block [animation:s02-item-in_200ms_var(--ease-snappy)]"
      >
        {current === "idle" ? label : current === "spawning" ? spawningLabel : spawnedLabel}
      </span>
    </Button>
  )
}

export { SpawnButton }
