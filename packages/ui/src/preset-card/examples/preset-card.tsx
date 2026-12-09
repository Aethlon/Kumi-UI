import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PresetCard, type PresetParameter } from "@kumi/ui/preset-card"

interface PresetData {
  id: string
  name: string
  badge: string
  model: string
  steps: number
  guidance: number
  sampler: string
  parameters: PresetParameter[]
  defaultEnabled?: boolean
}

const initialPresets: PresetData[] = [
  {
    id: "portrait-soft",
    name: "Portrait soft",
    badge: "Portrait",
    model: "SDXL 1.0",
    steps: 30,
    guidance: 7.5,
    sampler: "DPM++ 2M Karras",
    parameters: [
      { label: "Size", value: "1024 × 1024" },
      { label: "Seed", value: "Random" },
      { label: "Upscale", value: "Off" },
    ],
  },
  {
    id: "product-clean",
    name: "Product clean",
    badge: "Product",
    model: "FLUX.1",
    steps: 8,
    guidance: 3.5,
    sampler: "Euler",
    parameters: [
      { label: "Size", value: "1024 × 1024" },
      { label: "Background", value: "Studio white" },
      { label: "LoRA", value: "None" },
    ],
  },
  {
    id: "anime-line",
    name: "Anime line",
    badge: "Anime",
    model: "SDXL Anime",
    steps: 28,
    guidance: 6,
    sampler: "DPM++ SDE",
    parameters: [
      { label: "Size", value: "832 × 1216" },
      { label: "Style", value: "Line art" },
      { label: "Upscale", value: "Off" },
    ],
    defaultEnabled: false,
  },
]

interface DeletedPreset {
  preset: PresetData
  index: number
}

/* Applying is single-select, so the active preset reads at a glance. Deleting
   parks the card with an undo affordance instead of dropping it outright. */
export function PresetCardExample() {
  const [presets, setPresets] = React.useState<PresetData[]>(initialPresets)
  const [appliedId, setAppliedId] = React.useState<string | null>(null)
  const [deleted, setDeleted] = React.useState<DeletedPreset | null>(null)
  const [status, setStatus] = React.useState("No preset applied")

  function applyPreset(preset: PresetData, next: boolean) {
    setAppliedId(next ? preset.id : null)
    setStatus(next ? `Applied · ${preset.name}` : `Removed · ${preset.name}`)
  }

  function duplicatePreset(preset: PresetData) {
    setPresets((current) => [
      ...current,
      {
        ...preset,
        id: `${preset.id}-copy-${current.length + 1}`,
        name: `${preset.name} copy`,
      },
    ])
    setStatus(`Duplicated · ${preset.name}`)
  }

  function deletePreset(preset: PresetData) {
    const index = presets.findIndex((item) => item.id === preset.id)
    setDeleted(index >= 0 ? { preset, index } : null)
    setPresets((current) => current.filter((item) => item.id !== preset.id))
    if (appliedId === preset.id) {
      setAppliedId(null)
    }
    setStatus(`Deleted · ${preset.name}`)
  }

  function undoDelete() {
    if (!deleted) return
    setPresets((current) => {
      const next = [...current]
      next.splice(Math.min(deleted.index, next.length), 0, deleted.preset)
      return next
    })
    setDeleted(null)
    setStatus(`Restored · ${deleted.preset.name}`)
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3 p-2">
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {status}
      </p>
      {presets.length > 0 ? (
        presets.map((preset) => (
          <PresetCard
            key={preset.id}
            name={preset.name}
            badge={preset.badge}
            model={preset.model}
            steps={preset.steps}
            guidance={preset.guidance}
            sampler={preset.sampler}
            parameters={preset.parameters}
            applied={appliedId === preset.id}
            onApply={(next) => applyPreset(preset, next)}
            defaultEnabled={preset.defaultEnabled ?? true}
            toggleLabel="Auto-apply"
            onEnabledChange={(next) =>
              setStatus(`${next ? "Auto-apply on" : "Auto-apply off"} · ${preset.name}`)
            }
            onDuplicate={() => duplicatePreset(preset)}
            onDelete={() => deletePreset(preset)}
          />
        ))
      ) : (
        <p className="text-sm font-normal text-muted-foreground">
          No presets left. Undo the delete below to bring one back.
        </p>
      )}
      {deleted ? (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-border/35 bg-muted/40 px-3 py-2"
        >
          <p className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
            {deleted.preset.name} deleted
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={undoDelete}
            className="min-h-10 shrink-0 sm:min-h-8"
          >
            Undo
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export default PresetCardExample
