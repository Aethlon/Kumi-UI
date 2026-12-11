import { PencilSimple } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type MemoryType = "episodic" | "semantic" | "procedural"

const TYPE_STYLES: Record<MemoryType, string> = {
  semantic: "bg-brand/10 font-dotmatrix text-brand",
  episodic: "bg-rx-sky/10 font-dotmatrix text-rx-sky",
  procedural: "bg-muted font-dotmatrix text-muted-foreground",
}

function MemoryCard({
  text,
  type = "semantic",
  source,
  updated,
  onEdit,
  onForget,
  className,
}: {
  text: string
  type?: MemoryType
  source?: string
  updated?: string
  onEdit?: () => void
  onForget?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="memory-card"
      data-type={type}
      className={cn(
        "flex w-full max-w-md flex-col gap-2.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{text}</p>
        <Badge variant="secondary" className={TYPE_STYLES[type]}>
          {type.toUpperCase()}
        </Badge>
      </div>
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          {[source, updated].filter(Boolean).join(" · ")}
        </p>
        {onEdit ? (
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onEdit}
            aria-label="Edit memory"
            className="min-h-11 min-w-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <PencilSimple size={14} weight="light" />
          </Button>
        ) : null}
        {onForget ? (
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onForget}
            aria-label="Forget memory"
            className="min-h-11 min-w-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <XIcon className="size-3.5" />
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { MemoryCard }
export type { MemoryType }
