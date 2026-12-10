import * as React from "react"
import { ArrowsOutSimple } from "@phosphor-icons/react"

import { useLongPress } from "@kumi/hooks"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { FileIcon } from "../file-icon/file-icon"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../dialog/dialog"

interface PreviewAttachment {
  name: string
  src?: string
  meta?: string
}

function AttachmentPreview({
  attachment,
  onRemove,
  onOpen,
  className,
}: {
  attachment: PreviewAttachment
  onRemove?: () => void
  onOpen?: () => void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [loaded, setLoaded] = React.useState(false)
  const [revealed, setRevealed] = React.useState(false)
  // Keeps the hint mounted through its collapse so the reveal can animate out.
  const [hintVisible, setHintVisible] = React.useState(false)
  const { name, src, meta } = attachment

  // Hold the card to reveal the remove action — a shortcut only. The visible
  // Remove button does the same thing, Shift+F10 on a focused control inside
  // the card reveals it too, and Escape cancels the reveal. Nothing is
  // deleted by the hold itself.
  const longPress = useLongPress({
    onLongPress: () => setRevealed(true),
    disabled: !onRemove,
  })

  React.useEffect(() => {
    setLoaded(false)
  }, [src])

  React.useEffect(() => {
    if (revealed) {
      setHintVisible(true)
      return
    }
    const timer = window.setTimeout(() => setHintVisible(false), 200)
    return () => window.clearTimeout(timer)
  }, [revealed])

  return (
    <div
      data-slot="attachment-preview"
      data-loaded={loaded || undefined}
      data-revealed={revealed || undefined}
      data-holding={longPress.pressing || undefined}
      {...longPress.handlers}
      onKeyDown={(event) => {
        longPress.handlers.onKeyDown(event)
        if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
          // A keyboard commit must not swallow the user's next genuine click.
          longPress.handlers.onClickCapture({
            preventDefault() {},
            stopPropagation() {},
          } as unknown as React.MouseEvent)
        }
        if (event.key === "Escape") setRevealed(false)
      }}
      className={cn(
        "s02-reveal group/preview relative inline-flex w-full min-w-0 max-w-72 items-center gap-2.5 overflow-hidden rounded-xl bg-muted/60 px-2 py-2 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:bg-muted motion-reduce:transition-none",
        revealed && "bg-rx-rose/10 ring-2 ring-rx-rose/60 hover:bg-rx-rose/10",
        className
      )}
    >
      {src ? (
        <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-card">
          <img
            src={src}
            alt=""
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={cn(
              "size-10 object-cover transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              loaded ? "opacity-100" : "opacity-0",
            )}
          />
        </span>
      ) : (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-card">
          <FileIcon filename={name} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-normal text-foreground">
          {name}
        </span>
        {meta ? (
          <span className="block truncate font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
            {meta}
          </span>
        ) : null}
        <span
          data-slot="attachment-preview-reveal"
          data-state={revealed ? "open" : "closed"}
          aria-hidden={!revealed}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            revealed ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
          )}
        >
          <span className="min-h-0 overflow-hidden">
            {hintVisible ? (
              <span
                data-slot="attachment-preview-revealed-hint"
                role="status"
                className="flex items-center gap-1.5 truncate text-xs font-normal text-foreground"
              >
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
                Remove ready — press Remove · Esc cancels
              </span>
            ) : null}
          </span>
        </span>
      </span>
      {src ? (
        <Dialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            if (next) onOpen?.()
          }}
        >
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Enlarge ${name}`}
            onClick={() => setOpen(true)}
            className="size-11 shrink-0 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <ArrowsOutSimple size={14} weight="light" aria-hidden />
          </Button>
          <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="truncate pr-8">{name}</DialogTitle>
              {meta ? (
                <DialogDescription className="font-dotmatrix text-[0.7rem]">
                  {meta}
                </DialogDescription>
              ) : null}
            </DialogHeader>
            <img
              src={src}
              alt={name}
              className="max-h-[70vh] w-full rounded-lg object-contain"
            />
          </DialogContent>
        </Dialog>
      ) : null}
      {onRemove ? (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove ${name}`}
          data-revealed={revealed || undefined}
          onClick={() => {
            setRevealed(false)
            onRemove()
          }}
          className={cn(
            "size-11 shrink-0 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100",
            revealed && "bg-rx-rose/15 text-rx-rose hover:bg-rx-rose/20 hover:text-rx-rose",
          )}
        >
          <XIcon />
        </Button>
      ) : null}
      <span
        aria-hidden
        data-slot="attachment-preview-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-rx-rose transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </div>
  )
}

export { AttachmentPreview }
export type { PreviewAttachment }
