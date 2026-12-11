import {
  ArrowRightIcon as ArrowRight,
  ClockIcon as Clock,
  FilmSlateIcon as FilmSlate,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Separator } from "../separator/separator"
import {
  scriptCardStatusVariants,
  scriptCardVariants,
  type ScriptCardVariantProps,
} from "./script-card.variants"
import type { ScriptCardProps, ScriptCardStatus } from "./script-card.types"

const STATUS_LABEL: Record<ScriptCardStatus, string> = {
  draft: "Draft",
  review: "In review",
  ready: "Ready",
  shooting: "Shooting",
}

const STATUS_DOT: Record<ScriptCardStatus, string> = {
  draft: "bg-muted-foreground",
  review: "bg-rx-amber",
  ready: "bg-rx-emerald",
  shooting: "bg-rx-sky motion-safe:animate-pulse motion-reduce:animate-none",
}

function ScriptCard({
  sceneHeading,
  lines,
  runtime,
  status = "draft",
  shotCount,
  actionLabel = "Open script",
  onAction,
  className,
  variant,
  size,
}: ScriptCardProps & ScriptCardVariantProps) {
  return (
    <article
      data-slot="script-card"
      data-status={status}
      className={cn(scriptCardVariants({ variant, size }), className)}
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <span className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <FilmSlate size={16} weight="light" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block font-dotmatrix text-sm text-foreground">{sceneHeading}</span>
            <span className="block text-xs font-normal text-muted-foreground">
              {lines.length} {lines.length === 1 ? "line" : "lines"} of dialogue
            </span>
          </span>
        </span>
        <span data-slot="script-card-status" className={cn(scriptCardStatusVariants({ status }))}>
          <span aria-hidden="true" className={cn("size-1.5 rounded-full", STATUS_DOT[status])} />
          {STATUS_LABEL[status]}
        </span>
      </header>

      <div data-slot="script-card-lines" className="s02-list-in mt-4 grid gap-3">
        {lines.map((entry, index) => (
          <div key={index} className="min-w-0">
            {entry.speaker ? (
              <span className="block font-dotmatrix text-[0.625rem] tracking-wide text-muted-foreground uppercase">
                {entry.speaker}
              </span>
            ) : null}
            {entry.direction ? (
              <span className="block font-emphasis text-xs text-muted-foreground">
                ({entry.direction})
              </span>
            ) : null}
            <p className="text-sm font-normal text-foreground">{entry.line}</p>
          </div>
        ))}
        {lines.length === 0 ? (
          <p className="text-sm font-normal text-muted-foreground">No dialogue written yet.</p>
        ) : null}
      </div>

      <Separator className="my-4 bg-border/35" />

      <footer className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {runtime ? (
            <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
              <Clock size={16} weight="light" aria-hidden />
              {runtime}
            </span>
          ) : null}
          {shotCount !== undefined ? (
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {shotCount} {shotCount === 1 ? "SHOT" : "SHOTS"}
            </span>
          ) : null}
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={onAction}
          className="focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {actionLabel}
          <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </footer>
    </article>
  )
}

export { ScriptCard }
