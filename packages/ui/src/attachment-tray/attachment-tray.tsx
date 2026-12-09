import * as React from "react"

import { cn } from "@kumi/utils"

import { Chip } from "../chip/chip"
import { FileIcon } from "../file-icon/file-icon"

interface Attachment {
  id: string
  name: string
  meta?: string
}

const EXIT_MS = 180

function AttachmentTray({
  attachments,
  onRemove,
  className,
}: {
  attachments: Attachment[]
  onRemove?: (id: string) => void
  className?: string
}) {
  const [removing, setRemoving] = React.useState<string[]>([])
  const timers = React.useRef<number[]>([])

  React.useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
      timers.current = []
    },
    []
  )

  /* Leave the chip mounted for one eased exit, then hand removal to the
     owner. Without this the list snaps while the layout reflows. */
  function remove(id: string) {
    if (!onRemove || removing.includes(id)) return
    setRemoving((current) => [...current, id])
    const timer = window.setTimeout(() => {
      onRemove(id)
      setRemoving((current) => current.filter((item) => item !== id))
    }, EXIT_MS)
    timers.current.push(timer)
  }

  if (attachments.length === 0) return null

  return (
    <div
      data-slot="attachment-tray"
      role="list"
      aria-label="Attachments"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {attachments.map((attachment) => {
        const leaving = removing.includes(attachment.id)
        return (
          <Chip
            key={attachment.id}
            role="listitem"
            data-slot="attachment"
            data-removing={leaving || undefined}
            variant="muted"
            removeLabel={`Remove ${attachment.name}`}
            onRemove={onRemove ? () => remove(attachment.id) : undefined}
            className={cn(
              "s02-reveal max-w-56 gap-1.5 py-1 pr-1.5 pl-1.5 transition-[opacity,translate,scale] duration-[var(--duration-exit)] ease-[var(--ease-exit)] hover:translate-y-0 hover:shadow-none data-[removing]:scale-95 data-[removing]:opacity-0 data-[removing]:-translate-y-0.5 [&>button]:size-6 [&>button]:p-0"
            )}
          >
            <FileIcon
              filename={attachment.name}
              className="h-4 min-w-6 px-0.5 text-[0.5rem]"
            />
            <span className="min-w-0 truncate text-foreground">
              {attachment.name}
            </span>
            {attachment.meta ? (
              <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {attachment.meta}
              </span>
            ) : null}
          </Chip>
        )
      })}
    </div>
  )
}

export { AttachmentTray }
export type { Attachment }
