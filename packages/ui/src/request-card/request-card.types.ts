import type * as React from "react"

export interface RequestCardHeader {
  name: string
  value: string
}

export interface RequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  title?: string
  method: string
  url: string
  headers?: RequestCardHeader[] | Record<string, string>
  body?: string
  queryParams?: Record<string, string>
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onCopy?: (text: string) => void
}
