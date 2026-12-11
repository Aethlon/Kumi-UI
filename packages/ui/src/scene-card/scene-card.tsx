import {
  ArrowRightIcon as ArrowRight,
  MapPinIcon as MapPin,
  MoonIcon as Moon,
  SunIcon as Sun,
  SunHorizonIcon as SunHorizon,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "../avatar/avatar"
import { Button } from "../button/button"
import { Progress, ProgressLabel, ProgressValue } from "../progress/progress"
import { Separator } from "../separator/separator"
import {
  sceneCardStatusVariants,
  sceneCardVariants,
  type SceneCardVariantProps,
} from "./scene-card.variants"
import type { SceneCardProps, SceneCardStatus, SceneTimeOfDay } from "./scene-card.types"

const STATUS_LABEL: Record<SceneCardStatus, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  complete: "Complete",
  blocked: "Blocked",
}

const STATUS_DOT: Record<SceneCardStatus, string> = {
  planned: "bg-muted-foreground",
  "in-progress": "bg-rx-sky motion-safe:animate-pulse motion-reduce:animate-none",
  complete: "bg-rx-emerald",
  blocked: "bg-rx-rose",
}

const TIME_ICON: Record<SceneTimeOfDay, PhosphorIcon> = {
  day: Sun,
  night: Moon,
  dawn: SunHorizon,
  dusk: SunHorizon,
}

const MAX_VISIBLE = 3

function SceneCard({
  location,
  timeLabel,
  sceneLabel,
  timeOfDay = "day",
  description,
  characters = [],
  status = "planned",
  progress,
  actionLabel = "Open scene",
  onAction,
  className,
  variant,
  size,
}: SceneCardProps & SceneCardVariantProps) {
  const TimeIcon = TIME_ICON[timeOfDay]
  const visible = characters.slice(0, MAX_VISIBLE)
  const hiddenCount = characters.length - visible.length
  const clampedProgress =
    progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <article
      data-slot="scene-card"
      data-status={status}
      className={cn(sceneCardVariants({ variant, size }), className)}
    >
      <header className="flex flex-wrap items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2">
          <MapPin size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate text-sm font-normal text-foreground">{location}</span>
        </span>
        <span data-slot="scene-card-status" className={cn(sceneCardStatusVariants({ status }))}>
          <span aria-hidden="true" className={cn("size-1.5 rounded-full", STATUS_DOT[status])} />
          {STATUS_LABEL[status]}
        </span>
      </header>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <TimeIcon size={16} weight="light" aria-hidden />
          {timeLabel}
        </span>
        {sceneLabel ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">{sceneLabel}</span>
        ) : null}
      </div>

      {description ? (
        <p
          data-slot="scene-card-description"
          className="mt-3 line-clamp-3 text-sm font-normal text-muted-foreground"
        >
          {description}
        </p>
      ) : null}

      {characters.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <AvatarGroup>
            {visible.map((character) => (
              <Avatar key={character.name} size="sm">
                {character.image ? <AvatarImage src={character.image} alt={character.name} /> : null}
                <AvatarFallback aria-label={character.name}>{character.initials}</AvatarFallback>
              </Avatar>
            ))}
            {hiddenCount > 0 ? <AvatarGroupCount>+{hiddenCount}</AvatarGroupCount> : null}
          </AvatarGroup>
          <span className="min-w-0 truncate text-xs font-normal text-muted-foreground">
            {visible.map((c) => c.name).join(", ")}
            {hiddenCount > 0 ? ` +${hiddenCount} more` : ""}
          </span>
        </div>
      ) : null}

      {clampedProgress !== undefined ? (
        <Progress value={clampedProgress} className="mt-4 gap-2">
          <ProgressLabel className="font-dotmatrix text-xs text-muted-foreground">
            PROGRESS
          </ProgressLabel>
          <ProgressValue className="font-dotmatrix text-xs text-muted-foreground" />
        </Progress>
      ) : null}

      <Separator className="my-4 bg-border/35" />

      <footer className="flex items-center justify-end">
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

export { SceneCard }
