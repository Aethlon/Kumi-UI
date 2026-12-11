import * as React from "react"
import { CheckIcon as Check, FloppyDiskIcon as FloppyDisk, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { draftComposerVariants, type DraftComposerVariantProps } from "./draft-composer.variants"
import type { DraftComposerProps, DraftSaveState } from "./draft-composer.types"

const STATE_LABEL: Record<DraftSaveState, string> = {
  idle: "NO CHANGES",
  saving: "SAVING\u2026",
  saved: "SAVED",
}

function clock() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
}

function DraftComposer({
  className, variant, size, defaultTitle = "", defaultBody = "", autosaveMs = 700,
  placeholder = "Keep writing\u2026", disabled = false,
  onSaveStateChange, onSave, onDiscard, id,
}: DraftComposerProps & DraftComposerVariantProps) {
  const uid = React.useId().replace(/:/g, "")
  const [title, setTitle] = React.useState(defaultTitle)
  const [body, setBody] = React.useState(defaultBody)
  const [state, setState] = React.useState<DraftSaveState>("idle")
  const [savedAt, setSavedAt] = React.useState("")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current) }, [])

  function setStatus(next: DraftSaveState, at = "") {
    setState(next)
    setSavedAt(at)
    onSaveStateChange?.(next)
  }

  function markDirty(nextTitle: string, nextBody: string) {
    if (timer.current) window.clearTimeout(timer.current)
    if (!nextTitle.trim() && !nextBody.trim()) {
      setStatus("idle")
      return
    }
    setStatus("saving")
    timer.current = window.setTimeout(() => setStatus("saved", clock()), autosaveMs)
  }

  function discard() {
    if (timer.current) window.clearTimeout(timer.current)
    setTitle("")
    setBody("")
    setStatus("idle")
    onDiscard?.()
  }

  const words = body.trim() ? body.trim().split(/\s+/).length : 0
  const dotClass = state === "saved" ? "bg-rx-emerald" : state === "saving" ? "bg-rx-amber" : "bg-muted-foreground/50"
  const labelClass = "text-xs font-normal text-muted-foreground"

  return (
    <div id={id} data-slot="draft-composer" data-state={state} className={cn(draftComposerVariants({ variant, size }), className)}>
      <div className="flex flex-col gap-3">
        <div>
          <label htmlFor={`draft-title-${uid}`} className={labelClass}>Title</label>
          <Input
            id={`draft-title-${uid}`} type="text" value={title} disabled={disabled}
            onChange={(e) => { setTitle(e.target.value); markDirty(e.target.value, body) }}
            placeholder="Untitled draft" className="mt-1 w-full min-w-0"
          />
        </div>
        <div>
          <label htmlFor={`draft-body-${uid}`} className={labelClass}>Body</label>
          <Textarea
            id={`draft-body-${uid}`} value={body} disabled={disabled} rows={4}
            onChange={(e) => { setBody(e.target.value); markDirty(title, e.target.value) }}
            placeholder={placeholder} className="mt-1 min-h-24 w-full min-w-0 resize-y"
          />
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 border-t border-border/35 pt-3">
          <span role="status" aria-live="polite" className="mr-auto flex min-w-0 items-center gap-1.5 font-dotmatrix text-[0.7rem] text-muted-foreground">
            <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", state === "saving" && "motion-safe:s02-breathe", dotClass)} />
            <span key={state} className="s02-reveal truncate">
              {STATE_LABEL[state]}{state === "saved" && savedAt ? ` ${savedAt}` : ""}
            </span>
            <span className="shrink-0 tabular-nums">{words}W</span>
          </span>
          {onDiscard ? (
            <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={discard} className="min-h-11 gap-1 sm:min-h-7">
              <X size={13} weight="light" aria-hidden /> Discard
            </Button>
          ) : null}
          {onSave ? (
            <Button
              type="button" size="sm" disabled={disabled || (!title.trim() && !body.trim())}
              onClick={() => { if (timer.current) window.clearTimeout(timer.current); setStatus("saved", clock()); onSave({ title: title.trim(), body: body.trim() }) }}
              className="min-h-11 gap-1 sm:min-h-7"
            >
              {state === "saved" ? <Check size={13} weight="light" aria-hidden className="s02-check-pop text-rx-emerald" /> : <FloppyDisk size={13} weight="light" aria-hidden />} Save draft
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { DraftComposer }
