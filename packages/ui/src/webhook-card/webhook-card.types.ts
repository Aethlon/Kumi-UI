import type * as React from "react"

export type WebhookCardStatus = "delivered" | "pending" | "failed" | "retrying"

export interface WebhookCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  title?: string
  event: string
  endpoint?: string
  status?: WebhookCardStatus
  attempts?: number
  maxAttempts?: number
  payload?: string | Record<string, unknown>
  signature?: string
  receivedAt?: string
  defaultOpen?: boolean
  onRedeliver?: (attempt: number) => void
  onCopy?: (text: string) => void
}
