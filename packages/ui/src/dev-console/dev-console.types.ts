import type * as React from "react"

export type DevConsoleLineTone = "info" | "success" | "warn" | "error" | "system"

export interface DevConsoleLine {
  id: string
  text: string
  tone?: DevConsoleLineTone
  time?: string
}

export interface DevConsoleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  title?: string
  lines?: DevConsoleLine[]
  initialLines?: DevConsoleLine[]
  placeholder?: string
  emptyLabel?: string
  showInput?: boolean
  onCommand?: (command: string) => string | DevConsoleLine[] | void
  onClear?: () => void
}
