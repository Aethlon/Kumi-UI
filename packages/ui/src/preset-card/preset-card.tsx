import * as React from "react"

import { CheckIcon, CopyIcon } from "@kumi/icons"
import { Trash } from "@phosphor-icons/react"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import type { PresetCardProps } from "./preset-card.types"
import { presetCardVariants, type PresetCardVariantProps } from "./preset-card.variants"

function PresetCard({
  name,
  badge,
  model,
  steps,
  guidance,
  sampler,
  parameters,
  applied,
  defaultApplied = false,
  onApply,
  enabled,
  defaultEnabled = true,
  onEnabledChange,
  toggleLabel = "Enabled",
  applyLabel = "Apply",
  appliedLabel = "Applied",
  onDuplicate,
  onDelete,
  disabled = false,
  variant,
  size,
  className,
  children,
  ...props
}: PresetCardProps & Omit<PresetCardVariantProps, "applied">) {
  const [internalApplied, setInternalApplied] = React.useState(defaultApplied)
  const isApplied = applied ?? internalApplied

  const [internalEnabled, setInternalEnabled] = React.useState(defaultEnabled)
  const isEnabled = enabled ?? internalEnabled

  function toggleApplied() {
    const next = !isApplied
    if (applied === undefined) {
      setInternalApplied(next)
    }
    onApply?.(next)
  }

  function handleEnabledChange(next: boolean) {
    if (enabled === undefined) {
      setInternalEnabled(next)
    }
    onEnabledChange?.(next)
  }

  const metaParts: string[] = []
  if (model) metaParts.push(model)
  if (steps !== undefined) metaParts.push(`STEPS ${steps}`)
  if (guidance !== undefined) metaParts.push(`GUIDANCE ${guidance}`)
  if (sampler) metaParts.push(`SAMPLER ${sampler}`)
  const meta = metaParts.join(" · ")

  const applyButtonLabel = isApplied ? appliedLabel : applyLabel

  return (
    <article
      data-slot="preset-card"
      data-applied={isApplied}
      data-enabled={isEnabled}
      data-state={isApplied ? "applied" : "idle"}
      aria-label={name ? `${name} preset` : undefined}
      aria-disabled={disabled || undefined}
      className={cn(presetCardVariants({ variant, size, applied: isApplied }), className)}
      {...props}
    >
      <div data-slot="preset-card-header" className="flex min-w-0 items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {name ? (
              <span
                data-slot="preset-card-name"
                className="min-w-0 truncate text-sm font-normal text-foreground"
              >
                {name}
              </span>
            ) : null}
            {badge ? (
              <Badge
                variant="outline"
                data-slot="preset-card-badge"
                className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider uppercase"
              >
                {badge}
              </Badge>
            ) : null}
            {isApplied ? (
              <Badge
                data-slot="preset-card-applied-badge"
                className="s02-pop-in shrink-0 bg-brand/10 font-dotmatrix text-[0.65rem] tracking-wider text-brand uppercase motion-reduce:animate-none"
              >
                <CheckIcon aria-hidden="true" />
                {appliedLabel}
              </Badge>
            ) : null}
          </div>
          {meta ? (
            <p
              data-slot="preset-card-meta"
              title={meta}
              className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground"
            >
              {meta}
            </p>
          ) : null}
        </div>
      </div>

      {parameters && parameters.length > 0 ? (
        <ul
          data-slot="preset-card-parameters"
          className="flex flex-col divide-y divide-border/35 rounded-lg border border-border/35 bg-muted/30 px-2.5"
        >
          {parameters.map((parameter, index) => (
            <li
              key={`${parameter.label}-${index}`}
              data-slot="preset-card-parameter"
              className="flex min-w-0 items-baseline justify-between gap-3 py-1.5"
            >
              <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
                {parameter.label}
              </span>
              <span className="max-w-[55%] truncate font-dotmatrix text-xs text-foreground">
                {parameter.value}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {children ? (
        <div data-slot="preset-card-content" className="min-w-0">
          {children}
        </div>
      ) : null}

      <div
        data-slot="preset-card-toggle-row"
        className="flex items-center justify-between gap-3 border-t border-border/35 pt-3"
      >
        <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
          {toggleLabel}
        </span>
        <Switch
          size="sm"
          checked={isEnabled}
          disabled={disabled}
          onCheckedChange={handleEnabledChange}
          aria-label={name ? `${toggleLabel} for ${name} preset` : toggleLabel}
          className="shrink-0"
        />
      </div>

      <div data-slot="preset-card-actions" className="flex items-center gap-1.5">
        <Button
          type="button"
          variant={isApplied ? "secondary" : "default"}
          size="sm"
          disabled={disabled}
          onClick={toggleApplied}
          aria-pressed={isApplied}
          aria-label={name ? `${applyButtonLabel} ${name} preset` : undefined}
          data-slot="preset-card-apply"
          className="min-h-11 flex-1 sm:min-h-8"
        >
          <span
            key={String(isApplied)}
            className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none"
          >
            {isApplied ? <CheckIcon aria-hidden="true" /> : null}
            {applyButtonLabel}
          </span>
        </Button>
        {onDuplicate ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            disabled={disabled}
            onClick={onDuplicate}
            aria-label={name ? `Duplicate ${name} preset` : "Duplicate preset"}
            data-slot="preset-card-duplicate"
            className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground sm:min-h-7 sm:min-w-7"
          >
            <CopyIcon aria-hidden="true" />
          </Button>
        ) : null}
        {onDelete ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            disabled={disabled}
            onClick={onDelete}
            aria-label={name ? `Delete ${name} preset` : "Delete preset"}
            data-slot="preset-card-delete"
            className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-destructive sm:min-h-7 sm:min-w-7"
          >
            <Trash size={16} weight="light" aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </article>
  )
}

export { PresetCard }
