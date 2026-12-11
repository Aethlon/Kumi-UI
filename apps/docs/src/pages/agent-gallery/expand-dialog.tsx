import type { ReactNode } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@kumi/ui/dialog"

import { STAGE_DOTS } from "./stage"

/**
 * Expanded demo view: the same live component at 100%, unscaled, inside a
 * scrollable well. Escape and the close button dismiss it; Base UI returns
 * focus to whatever was focused before it opened (the card's Expand button).
 * Scrolling is acceptable here, so wide demos keep their full fidelity.
 */
export function ExpandDialog({
  open,
  onOpenChange,
  title,
  slug,
  category,
  demo,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  slug: string
  category: string
  demo: ReactNode
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] max-w-[calc(100vw-1.5rem)] gap-3 overflow-y-auto p-3 sm:max-w-[min(92vw,64rem)] sm:p-4">
        <DialogHeader className="gap-1 pr-12">
          <DialogTitle className="text-base text-foreground">{title}</DialogTitle>
          <DialogDescription className="flex flex-wrap items-center gap-x-2 gap-y-1 font-dotmatrix text-[0.65rem] tracking-wider uppercase">
            <span>{slug}</span>
            <span aria-hidden>·</span>
            <span>{category}</span>
            <span aria-hidden>·</span>
            <span>100% · scroll to inspect</span>
          </DialogDescription>
        </DialogHeader>
        <div
          className="max-h-[min(72dvh,44rem)] overflow-auto overscroll-contain rounded-xl border border-border/35 bg-background p-4 sm:p-6"
          style={STAGE_DOTS}
        >
          <div className="flex w-max min-w-full justify-center">{demo}</div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
