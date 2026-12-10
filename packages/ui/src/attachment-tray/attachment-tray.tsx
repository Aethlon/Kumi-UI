import * as React from "react"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Chip } from "../chip/chip"
import { FileIcon } from "../file-icon/file-icon"

interface Attachment {
  id: string
  name: string
  meta?: string
}

const EXIT_MS = 180

interface AttachmentTrayChipProps {
  attachment: Attachment
  leaving: boolean
  revealed: boolean
  onRemove?: (id: string) => void
  onReveal: (id: string | null) => void
}

function AttachmentTrayChip({ attachment, leaving, revealed, onRemove, onReveal }: AttachmentTrayChipProps) {
  const [dragX, setDragX] = React.useState<number | null>(null)
  const start = React.useRef<{ x: number; y: number; locked: boolean } | null>(null)

  // Hold the chip to reveal its remove action, or swipe it left past ~48px.
  // Both only reveal — the visible Remove button (or Shift+F10 to reveal,
  // then Enter on Remove) commits, Escape / swipe right dismisses.
  const longPress = useLongPress({
    onLongPress: () => onReveal(attachment.id),
    disabled: !onRemove,
  })

  function handlePointerDown(event: React.PointerEvent<HTMLSpanElement>) {
    longPress.handlers.onPointerDown(event)
    if (event.button !== 0) return
    start.current = { x: event.clientX, y: event.clientY, locked: false }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Best-effort capture; jsdom may refuse it.
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLSpanElement>) {
    longPress.handlers.onPointerMove(event)
    const origin = start.current
    if (!origin) return
    const dx = event.clientX - origin.x
    const dy = event.clientY - origin.y
    if (!origin.locked) {
      if (Math.hypot(dx, dy) <= 8) return
      if (Math.abs(dx) <= Math.abs(dy)) {
        start.current = null
        return
      }
      origin.locked = true
    }
    setDragX(Math.max(-72, Math.min(48, dx)))
  }

  function handlePointerUp() {
    longPress.handlers.onPointerUp({} as React.PointerEvent)
    const origin = start.current
    const dx = dragX ?? 0
    start.current = null
    if (origin?.locked) {
      if (dx <= -48) onReveal(attachment.id)
      else if (dx >= 32) onReveal(null)
    }
    setDragX(null)
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLSpanElement>) {
    longPress.handlers.onPointerCancel(event)
    start.current = null
    setDragX(null)
  }

  return (
    <span
      data-slot="attachment-chip-wrap"
      data-revealed={revealed || undefined}
      data-drag-x={dragX ?? undefined}
      data-holding={longPress.pressing || undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={(event) => {
        longPress.handlers.onPointerLeave(event)
        if (!start.current?.locked) setDragX(null)
      }}
      onClickCapture={longPress.handlers.onClickCapture}
      onKeyDown={(event) => {
        longPress.handlers.onKeyDown(event)
        if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
          longPress.handlers.onClickCapture({
            preventDefault() {},
            stopPropagation() {},
          } as unknown as React.MouseEvent)
        }
        if (event.key === "Escape") onReveal(null)
      }}
      style={{ transform: dragX === null ? undefined : `translateX(${dragX}px)` }}
      className={cn(
        "relative inline-flex max-w-full transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
        dragX !== null && "transition-none",
      )}
    >
      <Chip
        role="listitem"
        data-slot="attachment"
        data-removing={leaving || undefined}
        variant="muted"
        removeLabel={`Remove ${attachment.name}`}
        onRemove={onRemove ? () => onRemove(attachment.id) : undefined}
        className={cn(
          "s02-reveal max-w-56 gap-1.5 py-1 pr-1.5 pl-1.5 transition-[opacity,translate,scale,background-color] duration-[var(--duration-exit)] ease-[var(--ease-exit)] hover:translate-y-0 hover:shadow-none data-[removing]:scale-95 data-[removing]:opacity-0 data-[removing]:-translate-y-0.5 [&>button]:size-11 [&>button]:p-0 [&>button]:active:scale-[0.98] sm:[&>button]:size-6",
          revealed && "bg-rx-rose/15 text-rx-rose ring-2 ring-rx-rose/60",
        )}
      >
        <FileIcon
          filename={attachment.name}
          className="h-4 min-w-6 px-0.5 text-[0.5rem]"
        />
        <span className="min-w-0 truncate text-foreground">{attachment.name}</span>
        {attachment.meta ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {attachment.meta}
          </span>
        ) : null}
      </Chip>
      <span
        aria-hidden
        data-slot="attachment-tray-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-rx-rose transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </span>
  )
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
  const [removing, setRemoving] = React.useState<string[]>([])
  const [revealedId, setRevealedId] = React.useState<string | null>(null)
  // Keeps the hint text through the collapse after the reveal is dismissed.
  const [lastRevealed, setLastRevealed] = React.useState<string | null>(null)
  const timers = React.useRef<number[]>([])

  React.useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
      timers.current = []
    },
    []
  )

  React.useEffect(() => {
    if (revealedId !== null && !attachments.some((attachment) => attachment.id === revealedId)) {
      setRevealedId(null)
    }
  }, [attachments, revealedId])

  const revealed = attachments.find((attachment) => attachment.id === revealedId)
  const revealedName = revealed?.name ?? null

  React.useEffect(() => {
    if (revealedName) setLastRevealed(revealedName)
  }, [revealedName])

  /* Leave the chip mounted for one eased exit, then hand removal to the
     owner. Without this the list snaps while the layout reflows. */
  function remove(id: string) {
    if (!onRemove || removing.includes(id)) return
    setRevealedId(null)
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
      {attachments.map((attachment) => (
        <AttachmentTrayChip
          key={attachment.id}
          attachment={attachment}
          leaving={removing.includes(attachment.id)}
          revealed={revealedId === attachment.id}
          onRemove={onRemove ? remove : undefined}
          onReveal={setRevealedId}
        />
      ))}
      <div
        data-slot="attachment-tray-reveal"
        data-state={revealed ? "open" : "closed"}
        className={cn(
          "grid basis-full transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          revealed ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {lastRevealed ? (
            <p
              role={revealed ? "status" : undefined}
              aria-hidden={!revealed}
              data-slot="attachment-tray-hint"
              className="flex items-center gap-1.5 text-xs font-normal text-foreground"
            >
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              Remove revealed for {lastRevealed} — use its Remove button · Esc or swipe right dismisses
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { AttachmentTray }
export type { Attachment }
