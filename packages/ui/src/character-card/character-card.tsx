import * as React from "react"
import { PencilSimple } from "@phosphor-icons/react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card } from "../card/card"
import {
  characterCardVariants,
  characterMoodDotVariants,
  characterPortraitVariants,
  characterTraitChipVariants,
  type CharacterCardVariantProps,
} from "./character-card.variants"
import type { CharacterCardLayout, CharacterCardMood, CharacterCardProps } from "./character-card.types"

const MOOD_LABELS: Record<CharacterCardMood, string> = {
  cheerful: "Cheerful",
  calm: "Calm",
  focused: "Focused",
  weary: "Weary",
  mischievous: "Mischievous",
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function CharacterCard({
  name,
  role,
  meta,
  description,
  portraitSrc,
  portraitAlt,
  traits = [],
  activeTraits,
  mood = "calm",
  moodLabel,
  layout = "default",
  editable = true,
  editLabel = "Edit",
  onNameChange,
  onEdit,
  onTraitToggle,
  onMoodChange,
  children,
  className,
  ...props
}: CharacterCardProps & CharacterCardVariantProps) {
  const resolvedLayout: CharacterCardLayout = layout ?? "default"
  const [displayName, setDisplayName] = React.useState(name)
  const [draftName, setDraftName] = React.useState(name)
  const [editing, setEditing] = React.useState(false)
  const [internalActiveTraits, setInternalActiveTraits] = React.useState<string[]>(
    activeTraits ?? traits,
  )
  const inputId = React.useId()

  React.useEffect(() => {
    setDisplayName(name)
  }, [name])

  const isCompact = resolvedLayout === "compact"
  const active = activeTraits ?? internalActiveTraits
  const moodText = moodLabel ?? MOOD_LABELS[mood]

  function startEditing() {
    setDraftName(displayName)
    setEditing(true)
  }

  function saveName() {
    const next = draftName.trim()
    if (next.length === 0) {
      setEditing(false)
      return
    }
    setDisplayName(next)
    setEditing(false)
    onNameChange?.(next)
    onEdit?.(next)
  }

  function toggleTrait(trait: string) {
    const isActive = active.includes(trait)
    const nextActive = isActive ? active.filter((item) => item !== trait) : [...active, trait]
    if (activeTraits === undefined) {
      setInternalActiveTraits(nextActive)
    }
    onTraitToggle?.(trait, !isActive)
  }

  const moodDot = (
    <>
      <span aria-hidden="true" className={characterMoodDotVariants({ mood })} />
      <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
        {moodText}
      </span>
    </>
  )

  return (
    <Card
      data-slot="character-card"
      data-mood={mood}
      data-layout={resolvedLayout}
      size="sm"
      className={cn(characterCardVariants({ layout: resolvedLayout }), className)}
      {...props}
    >
      {/* Portrait band: sigil or image, with the mood control pinned top-right. */}
      <div data-slot="character-card-portrait" className={characterPortraitVariants({ layout: resolvedLayout })}>
        <Avatar
          size="lg"
          aria-label={portraitAlt ?? displayName}
          className={cn(
            "shrink-0 ring-1 ring-border/35",
            isCompact ? "size-12" : "size-16",
          )}
        >
          {portraitSrc ? <AvatarImage src={portraitSrc} alt={portraitAlt ?? displayName} /> : null}
          <AvatarFallback className="bg-accent font-dotmatrix text-foreground group-data-[size=lg]/avatar:text-base">
            {initials(displayName)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-muted-foreground">
            {role ? `${role} portrait` : "Character portrait"}
          </p>
          {meta ? (
            <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p>
          ) : null}
        </div>

        {onMoodChange ? (
          <button
            type="button"
            data-slot="character-card-mood"
            aria-label={`Mood: ${moodText}. Activate to change mood`}
            onClick={() => onMoodChange(mood)}
            className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2 transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:-translate-y-px hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transform-none"
          >
            {moodDot}
          </button>
        ) : (
          <span
            data-slot="character-card-mood"
            role="status"
            aria-label={`Mood: ${moodText}`}
            className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2"
          >
            {moodDot}
          </span>
        )}
      </div>

      {/* Identity: name (inline-editable), role badge, description. */}
      <div className="flex items-start gap-2 px-4 pt-4">
        <div className="min-w-0 flex-1">
          {editing ? (
            <label className="sr-only" htmlFor={inputId}>
              Character name
            </label>
          ) : null}
          {editing ? (
            <input
              id={inputId}
              data-slot="character-card-name-input"
              aria-label="Character name"
              autoFocus
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  saveName()
                }
                if (event.key === "Escape") {
                  event.preventDefault()
                  setEditing(false)
                }
              }}
              className="s02-reveal h-8 w-full rounded-lg border border-border/35 bg-background px-2 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          ) : (
            <p
              key={displayName}
              data-slot="character-card-name"
              className="s02-reveal truncate text-base font-normal tracking-tight text-foreground"
              style={{ animationDuration: "200ms" }}
            >
              {displayName}
            </p>
          )}
        </div>
        {role ? (
          <Badge variant="secondary" className="shrink-0 font-dotmatrix text-[0.65rem] uppercase">
            {role}
          </Badge>
        ) : null}
      </div>

      {description ? (
        <p className="px-4 pt-1.5 text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}

      {traits.length > 0 ? (
        <div
          data-slot="character-card-traits"
          role="group"
          aria-label="Character traits"
          className="flex flex-wrap gap-1.5 px-4 pt-3"
        >
          {traits.map((trait) => {
            const isActive = active.includes(trait)
            return (
              <button
                key={trait}
                type="button"
                data-slot="character-card-trait"
                data-trait={trait}
                aria-pressed={isActive}
                onClick={() => toggleTrait(trait)}
                className={characterTraitChipVariants({ active: isActive })}
              >
                {isActive ? (
                  <span key="check" className="s02-check-pop flex shrink-0" style={{ animationDuration: "200ms" }}>
                    <CheckIcon className="size-3 shrink-0" aria-hidden="true" />
                  </span>
                ) : null}
                {trait}
              </button>
            )
          })}
        </div>
      ) : null}

      {children ? <div className="px-4 pt-3 text-sm font-normal text-muted-foreground">{children}</div> : null}

      {/* Footer: meta fallback on the left, edit actions on the right. */}
      {editable || meta ? (
        <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-4">
          <span className="min-w-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
            {editing ? "EDITING NAME" : meta ?? ""}
          </span>
          {editable ? (
            editing ? (
              <span className="s02-pop-in inline-flex shrink-0 items-center gap-1.5" style={{ animationDuration: "200ms" }}>
                <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)} className="pointer-coarse:min-h-11 active:scale-[0.98]">
                  Cancel
                </Button>
                <Button type="button" size="sm" onClick={saveName} className="pointer-coarse:min-h-11 active:scale-[0.98]">
                  Save
                </Button>
              </span>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="shrink-0 pointer-coarse:min-h-11 active:scale-[0.98]"
                onClick={startEditing}
                aria-label={`Edit ${displayName}`}
              >
                <PencilSimple size={16} weight="light" color="currentColor" data-icon="inline-start" aria-hidden="true" />
                {editLabel}
              </Button>
            )
          ) : null}
        </div>
      ) : (
        <div className="pb-4" />
      )}
    </Card>
  )
}

export { CharacterCard }
