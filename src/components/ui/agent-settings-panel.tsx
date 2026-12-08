import * as React from "react"

import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NumberInput } from "@/components/ui/number-input"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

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
  tools,
  availableTools,
  onSave,
  className,
}: {
  defaultSettings?: Partial<AgentSettings>
  tools?: string[]
  availableTools?: string[]
  onSave?: (settings: AgentSettings) => void
  className?: string
}) {
  const available = availableTools ?? tools ?? DEFAULT_TOOLS
  const [name, setName] = React.useState(defaultSettings?.name ?? "")
  const [temperature, setTemperature] = React.useState(
    defaultSettings?.temperature ?? 0.4,
  )
  const [maxSteps, setMaxSteps] = React.useState(
    defaultSettings?.maxSteps ?? 12,
  )
  const [selectedTools, setSelectedTools] = React.useState<string[]>(
    () => defaultSettings?.tools ?? available.slice(0, 2),
  )

  function toggleTool(tool: string) {
    setSelectedTools((current) =>
      current.includes(tool)
        ? current.filter((selected) => selected !== tool)
        : [...current, tool],
    )
  }

  function save(event: React.FormEvent) {
    event.preventDefault()
    onSave?.({
      name,
      temperature,
      maxSteps,
      tools: available.filter((tool) => selectedTools.includes(tool)),
    })
  }

  return (
    <form
      data-slot="agent-settings-panel"
      onSubmit={save}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">Agent settings</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {selectedTools.length} tools
        </p>
      </div>

      <Field label="Agent name">
        <Input
          value={name}
          placeholder="Name this agent"
          aria-label="Agent name"
          onChange={(event) => setName(event.target.value)}
        />
      </Field>

      <Field label="Temperature">
        <div className="grid gap-2">
          <div className="flex justify-end">
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {temperature.toFixed(1)}
            </span>
          </div>
          <Slider
            value={[temperature]}
            min={0}
            max={1}
            step={0.1}
            aria-label="Temperature"
            onValueChange={(value) =>
              setTemperature(Array.isArray(value) ? (value[0] ?? 0) : value)
            }
          />
        </div>
      </Field>

      <Field label="Max steps">
        <NumberInput
          value={maxSteps}
          min={1}
          max={100}
          step={1}
          aria-label="Max steps"
          onValueChange={(value) => setMaxSteps(value ?? 1)}
        />
      </Field>

      <Field label="Tools" hint="Selected tools are available to this agent.">
        <div className="flex flex-wrap gap-2">
          {available.map((tool) => {
            const selected = selectedTools.includes(tool)
            return (
              <button
                key={tool}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleTool(tool)}
                className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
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
