import type * as React from "react"

export interface ReplyChainItem {
  id: string
  author: string
  text: React.ReactNode
  time?: string
  avatarLabel?: string
}

export interface ReplyChainProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: ReplyChainItem[]
  /** Id of the current (highlighted) item. Defaults to the last item. */
  currentId?: string
  onSelect?: (id: string) => void
}
