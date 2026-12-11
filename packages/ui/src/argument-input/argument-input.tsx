import * as React from "react"
import { PlusIcon as Plus, TrashIcon as Trash } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { argumentInputVariants, type ArgumentInputVariantProps } from "./argument-input.variants"
import type { ArgumentDefinition, ArgumentInputProps } from "./argument-input.types"

/*
 * ArgumentInput — ordered positional argument fields for a command or tool
 * call. Definitions describe the leading positions; rows can be added or
 * removed, and values stay an ordered string array.
 */
function ArgumentInput({
  label = "Arguments",
  definitions = [],
  value,
  defaultValue,
  onValueChange,
  addLabel = "Add argument",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: ArgumentInputProps & ArgumentInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `argument-input-${generatedId}`
  const [internal, setInternal] = React.useState<string[]>(() => {
    if (defaultValue) return [...defaultValue]
    if (definitions.length > 0) return definitions.map((definition) => definition.defaultValue ?? "")
    return [""]
  })
  const current = value ?? internal
  const rowCount = Math.max(current.length, definitions.length, 1)
  const rows: Array<{ definition?: ArgumentDefinition; fieldValue: string; index: number }> = Array.from(
    { length: rowCount },
    (_, index) => ({
      definition: definitions[index],
      fieldValue: current[index] ?? definitions[index]?.defaultValue ?? "",
      index,
    }),
  )
  const [leaving, setLeaving] = React.useState<number | null>(null)
  const leaveTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  // The timeout commits against the latest render, never the click that armed it.
  const latest = React.useRef<{ rows: typeof rows; commit: (next: string[]) => void }>({
    rows,
    commit: () => {},
  })
  latest.current = {
    rows,
    commit: (next: string[]) => {
      if (value === undefined) setInternal(next)
      onValueChange?.(next)
    },
  }

  React.useEffect(
    () => () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current)
    },
    [],
  )

  React.useEffect(() => {
    if (!disabled) return
    if (leaveTimer.current) clearTimeout(leaveTimer.current)
    leaveTimer.current = null
    setLeaving(null)
  }, [disabled])

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function update(index: number, nextValue: string) {
    const next = rows.map((row) => (row.index === index ? nextValue : row.fieldValue))
    commit(next)
  }

  function add() {
    commit([...rows.map((row) => row.fieldValue), ""])
  }

  /* Keep the row mounted for one eased exit before the values shift, so the
     list never snaps while it reflows. */
  function remove(index: number) {
    if (leaveTimer.current) clearTimeout(leaveTimer.current)
    setLeaving(index)
    leaveTimer.current = setTimeout(() => {
      leaveTimer.current = null
      setLeaving(null)
      const { rows: latestRows, commit: latestCommit } = latest.current
      latestCommit(latestRows.filter((row) => row.index !== index).map((row) => row.fieldValue))
    }, 180)
  }

  const filled = rows.filter((row) => row.fieldValue.trim() !== "").length

  return (
    <div
      data-slot="argument-input"
      data-filled-count={filled}
      className={cn(argumentInputVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span key={filled} data-slot="argument-input-count" className="s02-pop-in inline-block tabular-nums">
            {filled}
          </span>{" "}
          {filled === 1 ? "argument" : "arguments"}
        </span>
      </div>

      <div className="grid gap-2" role="group" aria-labelledby={`${groupId}-label`}>
        {rows.map((row) => {
          const definition = row.definition
          const position = String(row.index + 1).padStart(2, "0")
          const fieldLabel = definition?.label ?? definition?.name ?? `Argument ${row.index + 1}`
          const fieldId = `${groupId}-${row.index + 1}`
          return (
            <div
              key={row.index}
              data-slot="argument-input-row"
              data-leaving={leaving === row.index || undefined}
              className="s02-pop-in grid grid-cols-[auto_1fr_auto] items-end gap-1.5 transition-[opacity,transform] duration-[var(--duration-exit)] ease-[var(--ease-exit)] data-[leaving]:scale-95 data-[leaving]:opacity-0 motion-reduce:transition-none"
            >
              <span aria-hidden className="pb-2.5 font-dotmatrix text-xs text-muted-foreground">
                {position}
              </span>
              <div className="grid min-w-0 gap-1">
                <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
                  {fieldLabel}
                  {definition?.required ? (
                    <span aria-hidden className="ml-1 text-rx-rose">
                      *
                    </span>
                  ) : null}
                </label>
                {definition?.type === "select" ? (
                  <select
                    id={fieldId}
                    value={row.fieldValue}
                    disabled={disabled}
                    required={definition.required}
                    onChange={(event) => update(row.index, event.target.value)}
                    className="min-h-11 w-full min-w-0 rounded-lg border border-border/35 bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground outline-none transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/65 focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none sm:min-h-9"
                  >
                    <option value="">Select…</option>
                    {(definition.options ?? []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={fieldId}
                    type={definition?.type === "number" ? "number" : "text"}
                    value={row.fieldValue}
                    disabled={disabled}
                    required={definition?.required}
                    placeholder={definition?.placeholder ?? fieldLabel}
                    className="min-h-11 font-dotmatrix sm:min-h-9"
                    onChange={(event) => update(row.index, event.target.value)}
                  />
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove argument ${row.index + 1}`}
                disabled={disabled || rows.length <= 1 || leaving === row.index}
                onClick={() => remove(row.index)}
                className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
              >
                <Trash aria-hidden />
              </Button>
            </div>
          )
        })}
      </div>

      <div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled}
          onClick={add}
          className="min-h-11 sm:min-h-9"
        >
          <Plus data-icon="inline-start" aria-hidden />
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

export { ArgumentInput }
