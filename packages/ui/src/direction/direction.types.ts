import type * as React from "react"

export type DirectionValue = "ltr" | "rtl"

export interface DirectionContextValue {
  dir: DirectionValue
  setDir: (dir: DirectionValue) => void
}

export interface DirectionProviderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "dir" | "onChange"> {
  /** Controlled direction. Leave unset for internal state. */
  dir?: DirectionValue
  /** Initial direction when uncontrolled. */
  defaultDir?: DirectionValue
  onDirChange?: (dir: DirectionValue) => void
  children?: React.ReactNode
}
