import * as React from "react"
import { CheckIcon as Check, PencilSimpleIcon as PencilSimple, XIcon as X } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { inlineEditTriggerVariants, inlineEditVariants, type InlineEditVariantProps } from "./inline-edit.variants"
import type { InlineEditProps } from "./inline-edit.types"

function InlineEdit({
  className,
  inputClassName,
  label,
  value: valueProp,
  defaultValue = "",
  placeholder = "Not set",
  onSave,
  onChange,
  disabled = false,
  readOnly = false,
  size = "default",
  id: idProp,
  ...props
}: InlineEditProps & InlineEditVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const [internalValue, setInternalValue] = React.useState(String(defaultValue))
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [justSaved, setJustSaved] = React.useState(false)
  const [shaking, setShaking] = React.useState(false)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const refocusRef = React.useRef(false)
  const shakeTimer = React.useRef<number | null>(null)

  const value = valueProp === undefined ? internalValue : String(valueProp)

  React.useEffect(() => {
    if (!editing && refocusRef.current) {
      refocusRef.current = false
      triggerRef.current?.focus()
    }
  }, [editing])

  // Saved check draws in emerald, then the pencil returns. The end state
  // is identical under reduced motion (the pop collapses globally).
  React.useEffect(() => {
    if (!justSaved) return
    const timer = window.setTimeout(() => setJustSaved(false), 1200)
    return () => window.clearTimeout(timer)
  }, [justSaved])

  React.useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    },
    [],
  )

  function triggerShake() {
    setShaking(true)
    if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    shakeTimer.current = window.setTimeout(() => setShaking(false), 200)
    const el = rootRef.current
    if (
      el &&
      typeof el.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      try {
        el.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-3px)" },
            { transform: "translateX(3px)" },
            { transform: "translateX(-2px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 200, iterations: 1 },
        )
      } catch {
        // Element.animate unavailable in some environments; state set.
      }
    }
  }

  const startEdit = () => {
    if (disabled) return
    if (readOnly) {
      // Attempting to edit a read-only value shakes once - visible
      // feedback instead of a silent no-op.
      triggerShake()
      return
    }
    setDraft(value)
    setEditing(true)
  }

  // Long press (500ms hold with progress bar) is a rename shortcut on
  // the trigger. The trigger button itself is the visible equivalent:
  // click, Enter/Space, or Shift+F10 from the keyboard all enter edit
  // mode the same way. Movement past tolerance, leaving, or Escape
  // cancel the hold (handled by the hook).
  const longPress = useLongPress({
    disabled: disabled || readOnly,
    onLongPress: startEdit,
  })

  const save = () => {
    if (!editing) return
    if (valueProp === undefined) setInternalValue(draft)
    onSave?.(draft)
    onChange?.(draft)
    setJustSaved(true)
    refocusRef.current = true
    setEditing(false)
  }

  const cancel = () => {
    setDraft(value)
    refocusRef.current = true
    setEditing(false)
  }

  return (
    <div
      ref={rootRef}
      data-slot="inline-edit"
      data-editing={editing || undefined}
      data-saved={justSaved || undefined}
      data-shaking={shaking || undefined}
      className={cn(inlineEditVariants({ size }), "group", className)}
      onBlur={(event) => {
        if (!editing) return
        const next = event.relatedTarget as Node | null
        if (next && event.currentTarget.contains(next)) return
        save()
      }}
      {...props}
    >
      {label ? <Label htmlFor={editing ? id : undefined}>{label}</Label> : null}
      {editing ? (
        <div className="s02-dialog-in flex w-full min-w-0 items-center gap-1 motion-reduce:animate-none">
          <Input
            id={id}
            autoFocus
            value={draft}
            aria-label={label ? undefined : "Edit value"}
            className={cn(
              "min-h-11 min-w-0 flex-1 rounded-lg border border-border/35 bg-card px-3 font-normal shadow-none hover:bg-card focus-visible:bg-card sm:min-h-9",
              inputClassName
            )}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                save()
              } else if (event.key === "Escape") {
                event.preventDefault()
                cancel()
              }
            }}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Save"
            className="min-h-11 min-w-11 shrink-0 touch-manipulation text-muted-foreground duration-[120ms] hover:text-foreground active:scale-[0.98] sm:min-h-9 sm:min-w-9"
            onMouseDown={(event) => event.preventDefault()}
            onClick={save}
          >
            <Check size={16} weight="light" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Cancel"
            className="min-h-11 min-w-11 shrink-0 touch-manipulation text-muted-foreground duration-[120ms] hover:text-foreground active:scale-[0.98] sm:min-h-9 sm:min-w-9"
            onMouseDown={(event) => event.preventDefault()}
            onClick={cancel}
          >
            <X size={16} weight="light" />
          </Button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          id={id}
          type="button"
          data-slot="inline-edit-trigger"
          data-pressing={longPress.pressing || undefined}
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={label ? label + ": " + (value || placeholder) : "Edit value"}
          className={cn(inlineEditTriggerVariants({ size }))}
          onClick={startEdit}
          onPointerDown={longPress.handlers.onPointerDown}
          onPointerMove={longPress.handlers.onPointerMove}
          onPointerUp={longPress.handlers.onPointerUp}
          onPointerCancel={longPress.handlers.onPointerCancel}
          onPointerLeave={longPress.handlers.onPointerLeave}
          onKeyDown={longPress.handlers.onKeyDown}
          onClickCapture={longPress.handlers.onClickCapture}
        >
          <span className={cn("min-w-0 truncate", !value ? "text-muted-foreground" : null)}>{value || placeholder}</span>
          {justSaved ? (
            <Check
              size={16}
              weight="light"
              aria-hidden
              data-slot="inline-edit-saved-check"
              className="s02-check-pop shrink-0 text-rx-emerald"
              style={{ animationDuration: "250ms" }}
            />
          ) : (
            <PencilSimple
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground opacity-60 transition-opacity duration-150 ease-[var(--ease-snappy)] group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
            />
          )}
          <span
            aria-hidden
            data-slot="inline-edit-hold-progress"
            className="pointer-events-none absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-brand"
            style={{
              transform: `scaleX(${longPress.pressing ? 1 : 0})`,
              transitionProperty: "transform",
              transitionDuration: `${longPress.pressing ? longPress.threshold : 120}ms`,
              transitionTimingFunction: "linear",
            }}
          />
        </button>
      )}
    </div>
  )
}

export { InlineEdit }
