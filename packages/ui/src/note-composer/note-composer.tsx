import * as React from "react"
import {
  LockSimpleIcon as LockSimple,
  NotePencilIcon as NotePencil,
  UsersThreeIcon as UsersThree,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { noteComposerVariants, type NoteComposerVariantProps } from "./note-composer.variants"
import type { NoteComposerProps, NoteVisibility } from "./note-composer.types"

function NoteComposer({
  className, variant, size, value, defaultValue = "", defaultVisibility = "internal",
  placeholder = "Write an internal note\u2026", disabled = false,
  onValueChange, onVisibilityChange, onSubmit, id,
}: NoteComposerProps & NoteComposerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [visibility, setVisibility] = React.useState<NoteVisibility>(defaultVisibility)
  const current = value ?? internal

  function pick(next: NoteVisibility) {
    setVisibility(next)
    onVisibilityChange?.(next)
  }

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div id={id} data-slot="note-composer" className={cn(noteComposerVariants({ variant, size }), className)}>
      <div className="mb-2 flex min-w-0 flex-wrap items-center gap-1.5 px-0.5">
        <span className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <NotePencil size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">Internal note</span>
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1" role="group" aria-label="Note visibility">
          <Button type="button" size="xs" variant={visibility === "internal" ? "secondary" : "ghost"} aria-pressed={visibility === "internal"} disabled={disabled} onClick={() => pick("internal")} className="min-h-11 gap-1 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-6">
            <LockSimple size={12} weight="light" aria-hidden /> Internal
          </Button>
          <Button type="button" size="xs" variant={visibility === "team" ? "secondary" : "ghost"} aria-pressed={visibility === "team"} disabled={disabled} onClick={() => pick("team")} className="min-h-11 gap-1 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-6">
            <UsersThree size={12} weight="light" aria-hidden /> Team
          </Button>
        </span>
      </div>
      <PromptComposer
        value={current}
        onValueChange={update}
        onSubmit={(text) => onSubmit?.({ text, visibility })}
        placeholder={placeholder}
        disabled={disabled}
        footer={
          <span className="flex min-w-0 items-center gap-1.5" aria-live="polite">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                visibility === "internal" ? "bg-rx-amber" : "bg-rx-sky"
              )}
            />
            <span key={visibility} className="s02-pop-in truncate">
              {visibility === "internal" ? "ONLY VISIBLE TO YOU AND ADMINS" : "VISIBLE TO THE WHOLE TEAM"}
            </span>
          </span>
        }
      />
    </div>
  )
}

export { NoteComposer }
