import * as React from "react"
import { LockSimple, NotePencil, UsersThree } from "@phosphor-icons/react"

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
          <Button type="button" size="xs" variant={visibility === "internal" ? "secondary" : "ghost"} aria-pressed={visibility === "internal"} disabled={disabled} onClick={() => pick("internal")} className="gap-1">
            <LockSimple size={12} weight="light" aria-hidden /> Internal
          </Button>
          <Button type="button" size="xs" variant={visibility === "team" ? "secondary" : "ghost"} aria-pressed={visibility === "team"} disabled={disabled} onClick={() => pick("team")} className="gap-1">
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
          <span className="truncate">
            {visibility === "internal" ? "ONLY VISIBLE TO YOU AND ADMINS" : "VISIBLE TO THE WHOLE TEAM"}
          </span>
        }
      />
    </div>
  )
}

export { NoteComposer }
