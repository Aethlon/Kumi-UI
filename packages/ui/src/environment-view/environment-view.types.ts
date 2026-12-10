import type * as React from "react"

export interface EnvironmentVariable {
  key: string
  value: string
  secret?: boolean
  description?: string
}

export interface EnvironmentViewProps extends Omit<React.HTMLAttributes<HTMLElement>, "onCopy"> {
  variables: EnvironmentVariable[]
  title?: string
  subtitle?: string
  emptyLabel?: string
  onCopy?: (key: string, value: string) => void
}
