import * as React from "react"
import { PlayIcon as Play, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { macroComposerVariants, type MacroComposerVariantProps } from "./macro-composer.variants"
import type { MacroComposerMacro, MacroComposerProps } from "./macro-composer.types"

const DEFAULT_MACROS: MacroComposerMacro[] = [
  {
    id: "standup",
    label: "Standup update",
    description: "Yesterday, today, blockers",
    steps: ["Yesterday:", "Today:", "Blockers:"],
  },
  {
    id: "review",
    label: "Review request",
    description: "Ask for a code review",
    steps: ["Please review:", "Context:", "Deadline:"],
  },
  {
    id: "signoff",
    label: "Sign-off",
    description: "Close a thread politely",
    steps: ["Thanks all — approved.", "Next steps:"],
  },
]

/*
 * MacroComposer — run a macro to append its steps to the draft, track run
 * counts per macro, and define new macros from name + steps fields.
 */
function MacroComposer({
  label = "Macros",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, macro steps appear here…",
  macros = DEFAULT_MACROS,
  onMacroRun,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: MacroComposerProps & MacroComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `macro-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const nameId = `${fieldId}-name`
  const stepsId = `${fieldId}-steps`
  const [internal, setInternal] = React.useState(defaultValue)
  const [macroList, setMacroList] = React.useState<MacroComposerMacro[]>(macros)
  const [runCounts, setRunCounts] = React.useState<Record<string, number>>({})
  const [newName, setNewName] = React.useState("")
  const [newSteps, setNewSteps] = React.useState("")
  const [formError, setFormError] = React.useState("")
  const current = value ?? internal

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function runMacro(macro: MacroComposerMacro) {
    const separator =
      current.trim() === "" ? "" : current.endsWith("\n\n") ? "" : current.endsWith("\n") ? "\n" : "\n\n"
    setText(`${current}${separator}${macro.steps.join("\n")}\n`)
    setRunCounts((prev) => ({ ...prev, [macro.id]: (prev[macro.id] ?? 0) + 1 }))
    onMacroRun?.(macro)
  }

  function addMacro() {
    const steps = newSteps
      .split(",")
      .map((step) => step.trim())
      .filter(Boolean)
    if (newName.trim() === "" || steps.length === 0) {
      setFormError("Give the macro a name and at least one step (comma-separated).")
      return
    }
    setFormError("")
    setMacroList((prev) => [
      ...prev,
      { id: `macro-${Date.now()}`, label: newName.trim(), steps },
    ])
    setNewName("")
    setNewSteps("")
  }

  return (
    <div data-slot="macro-composer" className={cn(macroComposerVariants({ variant, size }), className)} {...props}>
      <div className="min-w-0">
        <label htmlFor={textId} className="text-sm font-normal text-foreground">
          {label}
        </label>
        <p className="text-xs font-normal text-muted-foreground">Run a macro to append its steps; counts track each run.</p>
      </div>

      <ul className="flex flex-col gap-2">
        {macroList.map((macro, index) => (
          <li
            key={macro.id}
            className="s02-pop-in flex flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/40 px-2.5 py-2"
            style={{ animationDelay: `${Math.min(index, 9) * 30}ms` }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-normal text-foreground">{macro.label}</p>
              <p className="truncate text-xs font-normal text-muted-foreground">
                {macro.description ?? macro.steps.join(" · ")}
              </p>
            </div>
            <Badge variant="outline" className="font-dotmatrix tabular-nums" aria-live="polite" data-run-count={runCounts[macro.id] ?? 0}>
              <span key={runCounts[macro.id] ?? 0} className="s02-pop-in inline-block">
                ran {runCounts[macro.id] ?? 0}×
              </span>
            </Badge>
            <Button
              type="button"
              size="sm"
              disabled={disabled}
              aria-label={`Run macro ${macro.label}`}
              onClick={() => runMacro(macro)}
              className="max-sm:min-h-11"
            >
              <Play weight="light" data-icon="inline-start" />
              Run
            </Button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2 rounded-lg border border-border/35 p-2.5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <label htmlFor={nameId} className="text-xs font-normal text-muted-foreground">
              New macro name
            </label>
            <Input
              id={nameId}
              value={newName}
              disabled={disabled}
              placeholder="Weekly report"
              className="max-sm:min-h-11"
              onChange={(event) => setNewName(event.target.value)}
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <label htmlFor={stepsId} className="text-xs font-normal text-muted-foreground">
              Steps (comma-separated)
            </label>
            <Input
              id={stepsId}
              value={newSteps}
              disabled={disabled}
              placeholder="Headline, Highlights, Risks"
              aria-invalid={formError !== ""}
              aria-describedby={formError ? `${stepsId}-error` : undefined}
              className="max-sm:min-h-11"
              onChange={(event) => {
                setNewSteps(event.target.value)
                setFormError("")
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  addMacro()
                }
              }}
            />
          </div>
          <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={addMacro} className="max-sm:min-h-11">
            <Plus weight="light" data-icon="inline-start" />
            Add macro
          </Button>
        </div>
        <div
          data-slot="macro-composer-error"
          data-visible={formError ? true : undefined}
          aria-hidden={!formError}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            formError
              ? "[grid-template-rows:1fr] opacity-100"
              : "[grid-template-rows:0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <p
              id={`${stepsId}-error`}
              role={formError ? "alert" : undefined}
              className="pt-1 text-xs font-normal text-destructive"
            >
              {formError}
            </p>
          </div>
        </div>
      </div>

      <label htmlFor={textId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={textId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  )
}

export { MacroComposer }
