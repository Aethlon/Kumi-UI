import { cn } from "@kumi/utils"
import { XIcon } from "@kumi/icons"

interface Attachment {
  id: string
  name: string
  meta?: string
}

function AttachmentTray({
  attachments,
  onRemove,
  className,
}: {
  attachments: Attachment[]
  onRemove?: (id: string) => void
  className?: string
}) {
  if (attachments.length === 0) return null

  return (
    <div
      data-slot="attachment-tray"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {attachments.map((attachment) => (
        <span
          key={attachment.id}
          className="inline-flex max-w-48 items-center gap-1.5 rounded-lg bg-muted px-2 py-1 text-xs font-normal text-foreground"
        >
          <span className="truncate">{attachment.name}</span>
          {attachment.meta ? (
            <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
              {attachment.meta}
            </span>
          ) : null}
          {onRemove ? (
            <button
              type="button"
              aria-label={`Remove ${attachment.name}`}
              onClick={() => onRemove(attachment.id)}
              className="inline-flex shrink-0 items-center justify-center rounded outline-none opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <XIcon className="size-3" />
            </button>
          ) : null}
        </span>
      ))}
    </div>
  )
}

export { AttachmentTray }
export type { Attachment }
