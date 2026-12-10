import type * as React from "react"

export type PrCardStatus = "open" | "merged" | "closed" | "draft"

export interface PrCardChecks {
  passed: number
  total: number
  failed?: number
}

export interface PrCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  number: number
  title: string
  status?: PrCardStatus
  author?: string
  branch?: string
  checks?: PrCardChecks
  additions?: number
  deletions?: number
  filesChanged?: number
  onOpen?: (number: number) => void
}
