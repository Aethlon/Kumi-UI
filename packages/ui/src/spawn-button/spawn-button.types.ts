import type * as React from "react"

export type SpawnButtonState = "idle" | "spawning" | "spawned"

export interface SpawnButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Controlled spawn state. Omit for internal click → spawning → spawned flow. */
  state?: SpawnButtonState
  label?: string
  spawningLabel?: string
  spawnedLabel?: string
  onSpawn?: () => void | Promise<void>
}
