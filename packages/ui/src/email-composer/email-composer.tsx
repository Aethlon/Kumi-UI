import * as React from "react"
import {
  EnvelopeSimpleIcon as EnvelopeSimple,
  FloppyDiskIcon as FloppyDisk,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { emailComposerVariants, type EmailComposerVariantProps } from "./email-composer.variants"
import type { EmailComposerProps } from "./email-composer.types"

function EmailComposer({
  className, variant, size, defaultTo = "", defaultSubject = "", defaultBody = "",
  placeholder = "Write the message\u2026", disabled = false,
  onSubmit, onSaveDraft, onDiscard, id,
}: EmailComposerProps & EmailComposerVariantProps) {
  const uid = React.useId().replace(/:/g, "")
  const [to, setTo] = React.useState(defaultTo)
  const [subject, setSubject] = React.useState(defaultSubject)
  const [body, setBody] = React.useState(defaultBody)
  const [touched, setTouched] = React.useState(false)
  const toValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to.trim())
  const showError = touched && to.trim().length > 0 && !toValid
  const canSend = toValid && body.trim().length > 0 && !disabled

  function payload() {
    return { to: to.trim(), subject: subject.trim(), body: body.trim() }
  }

  function discard() {
    setTo("")
    setSubject("")
    setBody("")
    setTouched(false)
    onDiscard?.()
  }

  const labelClass = "text-xs font-normal text-muted-foreground"
  const fieldClass = "mt-1 w-full min-w-0"

  return (
    <form
      id={id}
      data-slot="email-composer"
      className={cn(emailComposerVariants({ variant, size }), className)}
      onSubmit={(event) => {
        event.preventDefault()
        setTouched(true)
        if (canSend) onSubmit?.(payload())
      }}
    >
      <div className="flex flex-col gap-3">
        <div>
          <label htmlFor={`email-to-${uid}`} className={labelClass}>To</label>
          <Input
            id={`email-to-${uid}`}
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="name@example.com"
            disabled={disabled}
            aria-invalid={showError || undefined}
            aria-describedby={showError ? `email-to-error-${uid}` : undefined}
            className={fieldClass}
          />
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              showError ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              {showError ? (
                <p id={`email-to-error-${uid}`} role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-normal text-destructive">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
                  Enter a valid email address.
                </p>
              ) : null}
            </div>
          </div>
        </div>
        <div>
          <label htmlFor={`email-subject-${uid}`} className={labelClass}>Subject</label>
          <Input id={`email-subject-${uid}`} type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" disabled={disabled} className={fieldClass} />
        </div>
        <div>
          <label htmlFor={`email-body-${uid}`} className={labelClass}>Message</label>
          <Textarea id={`email-body-${uid}`} value={body} onChange={(e) => setBody(e.target.value)} placeholder={placeholder} disabled={disabled} rows={4} className={cn(fieldClass, "min-h-24 resize-y")} />
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 border-t border-border/35 pt-3">
          <span className="mr-auto flex min-w-0 items-center gap-1.5 font-dotmatrix text-[0.7rem] text-muted-foreground">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                toValid ? "bg-rx-emerald" : showError ? "bg-rx-rose" : "bg-muted-foreground/60",
              )}
            />
            <EnvelopeSimple size={12} weight="light" aria-hidden className="shrink-0" />
            <span key={toValid ? "ready" : "required"} className="s02-reveal truncate">
              {toValid ? "READY TO SEND" : "RECIPIENT REQUIRED"}
            </span>
          </span>
          {onDiscard ? (
            <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={discard} className="min-h-11 gap-1 sm:min-h-7">
              <Trash size={13} weight="light" aria-hidden /> Discard
            </Button>
          ) : null}
          {onSaveDraft ? (
            <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={() => onSaveDraft(payload())} className="min-h-11 gap-1 sm:min-h-7">
              <FloppyDisk size={13} weight="light" aria-hidden /> Save draft
            </Button>
          ) : null}
          <Button type="submit" size="sm" disabled={!canSend} className="min-h-11 gap-1.5 sm:min-h-7">
            <PaperPlaneTilt size={13} weight="light" aria-hidden /> Send
          </Button>
        </div>
      </div>
    </form>
  )
}

export { EmailComposer }
