import type * as React from "react"

export interface SeedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number
  defaultValue?: number
  onValueChange?: (seed: number) => void
  locked?: boolean
  defaultLocked?: boolean
  onLockedChange?: (locked: boolean) => void
  disabled?: boolean
  label?: string
}
