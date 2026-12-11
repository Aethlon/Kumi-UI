import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { agentSettingsVariants, type AgentSettingsVariantProps } from "./agent-settings.variants"
import type { AgentSettingsProps, AgentSettingsValues } from "./agent-settings.types"

const DEFAULT_MODELS = ["auto", "spark-4", "terra-2", "ember-1"]

const DEFAULT_VALUES: AgentSettingsValues = {
  model: "auto",
  temperature: 0.4,
  maxSteps: 12,
  autoApproveTools: false,
  streaming: true,
}

function clampSteps(value: number) {
  return Math.min(100, Math.max(1, Math.round(value)))
}

function AgentSettings({
  defaultValue,
  value,
  models,
  disabled = false,
  onChange,
  onSave,
  className,
  variant,
  size,
  ...props
}: AgentSettingsProps & AgentSettingsVariantProps) {
  const temperatureId = React.useId()
  const [internal, setInternal] = React.useState<AgentSettingsValues>({
    ...DEFAULT_VALUES,
    ...defaultValue,
  })
  const current = value ?? internal
  const options = models ?? DEFAULT_MODELS

  function update(patch: Partial<AgentSettingsValues>) {
    const next = { ...current, ...patch }
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  return (
    <div
      data-slot="agent-settings"
      className={cn(agentSettingsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-normal text-foreground">Agent settings</h3>
        <span
          key={`${current.model}-${current.maxSteps}`}
          className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          {current.model.toUpperCase()} · {current.maxSteps} STEPS
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-normal text-muted-foreground">Model</span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Model">
          {options.map((model) => {
            const selected = model === current.model
            return (
              <button
                key={model}
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                onClick={() => update({ model })}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md px-3 py-1 font-dotmatrix text-[0.7rem] outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 sm:min-h-7",
                  selected
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-surface)]"
                    : "bg-muted/60 text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {model}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={temperatureId} className="text-xs font-normal text-muted-foreground">
            Temperature
          </label>
          <span
            key={current.temperature.toFixed(1)}
            className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] font-dotmatrix text-xs text-foreground tabular-nums motion-reduce:animate-none"
          >
            {current.temperature.toFixed(1)}
          </span>
        </div>
        <Slider
          id={temperatureId}
          value={[current.temperature]}
          min={0}
          max={2}
          step={0.1}
          disabled={disabled}
          aria-label="Temperature"
          onValueChange={(next) =>
            update({ temperature: Array.isArray(next) ? (next[0] ?? 0) : next })
          }
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-normal text-muted-foreground">Max steps</p>
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">1 – 100</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            disabled={disabled || current.maxSteps <= 1}
            aria-label="Decrease max steps"
            onClick={() => update({ maxSteps: clampSteps(current.maxSteps - 1) })}
          >
            <Minus weight="light" aria-hidden="true" />
          </Button>
          <span aria-live="polite" className="w-10 text-center font-dotmatrix text-sm text-foreground tabular-nums">
            <span
              key={current.maxSteps}
              className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
            >
              {current.maxSteps}
            </span>
          </span>
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            disabled={disabled || current.maxSteps >= 100}
            aria-label="Increase max steps"
            onClick={() => update({ maxSteps: clampSteps(current.maxSteps + 1) })}
          >
            <Plus weight="light" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border/25 pt-3">
        <div className="min-w-0">
          <p className="text-sm font-normal text-foreground">Auto-approve tool calls</p>
          <p className="truncate text-xs text-muted-foreground">Skip confirmation for trusted tools</p>
        </div>
        <Switch
          checked={current.autoApproveTools}
          disabled={disabled}
          aria-label="Auto-approve tool calls"
          onCheckedChange={(checked) => update({ autoApproveTools: checked === true })}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-normal text-foreground">Stream output</p>
          <p className="truncate text-xs text-muted-foreground">Show tokens as they are produced</p>
        </div>
        <Switch
          checked={current.streaming}
          disabled={disabled}
          aria-label="Stream output"
          onCheckedChange={(checked) => update({ streaming: checked === true })}
        />
      </div>

      {onSave ? (
        <Button type="button" size="sm" className="self-start" disabled={disabled} onClick={() => onSave(current)}>
          Save settings
        </Button>
      ) : null}
    </div>
  )
}

export { AgentSettings }
