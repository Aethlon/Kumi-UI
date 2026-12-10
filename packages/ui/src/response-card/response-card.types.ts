import type * as React from "react"

export interface ResponseCardHeader {
  name: string
  value: string
}

export type ResponseCardTab = "body" | "headers"

export interface ResponseCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  title?: string
  status: number
  statusText?: string
  headers?: ResponseCardHeader[] | Record<string, string>
  body?: string
  durationMs?: number
  sizeBytes?: number
  defaultTab?: ResponseCardTab
  emptyBodyLabel?: string
  onCopy?: (text: string) => void
}
