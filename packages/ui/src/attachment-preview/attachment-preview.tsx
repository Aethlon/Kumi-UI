import * as React from "react"
import { ArrowsOutSimple } from "@phosphor-icons/react"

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
  const { name, src, meta } = attachment

  React.useEffect(() => {
    setLoaded(false)
  }, [src])

  return (
    <div
      data-slot="attachment-preview"
      data-loaded={loaded || undefined}
      className={cn(
        "s02-reveal group/preview inline-flex w-full min-w-0 max-w-72 items-center gap-2.5 rounded-xl bg-muted/60 px-2 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted",
        className
      )}
    >
      {src ? (
        <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-card">
          <img
            src={src}
            alt=""
            onLoad={() => setLoaded(true)}
            className="size-10 object-cover"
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
            className="size-9 shrink-0 text-muted-foreground sm:size-7"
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
          onClick={onRemove}
          className="size-9 shrink-0 text-muted-foreground sm:size-7"
        >
          <XIcon />
        </Button>
      ) : null}
    </div>
  )
}

export { AttachmentPreview }
export type { PreviewAttachment }
