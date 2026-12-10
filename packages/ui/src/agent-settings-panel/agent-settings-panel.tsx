import * as React from "react"

import { Button } from "../button/button"
import { Chip } from "../chip/chip"
import { Field } from "../field/field"
import { Input } from "../input/input"
import { NumberInput } from "../number-input/number-input"
import { Slider } from "../slider/slider"
import { cn } from "@kumi/utils"

interface AgentSettings {
  name: string
  temperature: number
  maxSteps: number
  tools: string[]
}

const DEFAULT_TOOLS = [
  "Web search",
  "File reads",
  "Shell",
  "Browser",
  "Code edits",
  "Database",
]

function AgentSettingsPanel({
  defaultSettings,
  settings,
  onSettingsChange,
  tools,
  availableTools,
  onSave,
  className,
}: {
  defaultSettings?: Partial<AgentSettings>
  /** Controlled settings; edits are reported through onSettingsChange. */
  settings?: AgentSettings
  onSettingsChange?: (settings: AgentSettings) => void
  tools?: string[]
  availableTools?: string[]
  onSave?: (settings: AgentSettings) => void
  className?: string
}) {
  const available = availableTools ?? tools ?? DEFAULT_TOOLS
  const [internal, setInternal] = React.useState<AgentSettings>(() => ({
    name: defaultSettings?.name ?? "",
    temperature: defaultSettings?.temperature ?? 0.4,
    maxSteps: defaultSettings?.maxSteps ?? 12,
    tools: defaultSettings?.tools ?? available.slice(0, 2),
  }))
  const [saved, setSaved] = React.useState(false)
  const current = settings ?? internal

  /* A new controlled snapshot (or any edit) retires the saved banner. */
  React.useEffect(() => {
    setSaved(false)
  }, [settings])

  function update(patch: Partial<AgentSettings>) {
    setSaved(false)
    const next = { ...current, ...patch }
    if (settings === undefined) setInternal(next)
    onSettingsChange?.(next)
  }

  function toggleTool(tool: string) {
    update({
      tools: current.tools.includes(tool)
        ? current.tools.filter((selected) => selected !== tool)
        : [...current.tools, tool],
    })
  }

  function save(event: React.FormEvent) {
    event.preventDefault()
    onSave?.({
      ...current,
      tools: available.filter((tool) => current.tools.includes(tool)),
    })
    setSaved(true)
  }

  return (
    <form
      data-slot="agent-settings-panel"
      data-saved={saved || undefined}
      onSubmit={save}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">Agent settings</p>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span
            key={current.tools.length}
            className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
          >
            {current.tools.length} tools
          </span>
        </p>
      </div>

      <div
        data-slot="agent-settings-panel-saved"
        data-state={saved ? "open" : "closed"}
        inert={!saved}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          saved ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="rounded-lg bg-rx-emerald/12 px-3 py-2 font-dotmatrix text-[0.65rem] text-rx-emerald">
            SETTINGS SAVED
          </p>
        </div>
      </div>

      <Field label="Agent name">
        <Input
          value={current.name}
          placeholder="Name this agent"
          aria-label="Agent name"
          onChange={(event) => {
            update({ name: event.target.value })
          }}
        />
      </Field>

      <Field label="Temperature">
        <div className="grid gap-2">
          <div className="flex justify-end">
            <span
              key={current.temperature.toFixed(1)}
              className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
            >
              {current.temperature.toFixed(1)}
            </span>
          </div>
          <Slider
            value={[current.temperature]}
            min={0}
            max={1}
            step={0.1}
            aria-label="Temperature"
            onValueChange={(value) => {
              update({ temperature: Array.isArray(value) ? (value[0] ?? 0) : value })
            }}
          />
        </div>
      </Field>

      <Field label="Max steps">
        <NumberInput
          value={current.maxSteps}
          min={1}
          max={100}
          step={1}
          aria-label="Max steps"
          onValueChange={(value) => {
            update({ maxSteps: value ?? 1 })
          }}
        />
      </Field>

      <Field label="Tools" hint="Selected tools are available to this agent.">
        <div className="flex flex-wrap gap-2">
          {available.map((tool) => {
            const selected = current.tools.includes(tool)
            return (
              <button
                key={tool}
                type="button"
                aria-pressed={selected}
                data-selected={selected || undefined}
                onClick={() => toggleTool(tool)}
                className="min-h-11 rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] sm:min-h-0"
              >
                <Chip variant="muted" selected={selected}>
                  {tool}
                </Chip>
              </button>
            )
          })}
        </div>
      </Field>

      <Button type="submit" size="sm" className="self-start">
        Save settings
      </Button>
    </form>
  )
}

export { AgentSettingsPanel }
export type { AgentSettings }
