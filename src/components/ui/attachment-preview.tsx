import * as React from "react"
import { ArrowsOutSimple } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FileIcon } from "@/components/ui/file-icon"
import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface PreviewAttachment {
  name: string
  src?: string
  meta?: string
}

function AttachmentPreview({
  attachment,
  onRemove,
  className,
}: {
  attachment: PreviewAttachment
  onRemove?: () => void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const { name, src, meta } = attachment

  return (
    <div
      data-slot="attachment-preview"
      className={cn(
        "inline-flex max-w-72 items-center gap-2.5 rounded-xl bg-muted px-2 py-2",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt=""
          className="size-10 shrink-0 rounded-lg object-cover"
        />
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
          <span className="block font-dotmatrix text-[0.65rem] text-muted-foreground">
            {meta}
          </span>
        ) : null}
      </span>
      {src ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Enlarge ${name}`}
            onClick={() => setOpen(true)}
            className="shrink-0"
          >
            <ArrowsOutSimple weight="light" aria-hidden />
          </Button>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="truncate pr-8">{name}</DialogTitle>
              {meta ? (
                <DialogDescription className="font-dotmatrix text-[0.65rem]">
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
          size="icon-xs"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
          className="shrink-0"
        >
          <XIcon />
        </Button>
      ) : null}
    </div>
  )
}

export { AttachmentPreview }
export type { PreviewAttachment }
