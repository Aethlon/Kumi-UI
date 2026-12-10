import type * as React from "react"

export interface PatchViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onCopy"> {
  patch: string
  filename?: string
  title?: string
  onCopy?: (patch: string) => void
}
