import * as React from "react"

import { StyleCard, type StyleSwatchInput } from "@kumi/ui/style-card"

interface Preset {
  id: string
  name: string
  descriptor: string
  badge?: string
  swatches: StyleSwatchInput[]
  prompt: string
  meta: string
}

const PRESETS: Preset[] = [
  {
    id: "cinematic",
    name: "Cinematic",
    descriptor: "Moody shadows, teal grade and soft halation.",
    badge: "Popular",
    swatches: ["cyan", "violet", "brand", "amber", "rose"],
    prompt:
      "cinematic lighting, teal-and-orange grade, shallow depth of field, fine film grain, anamorphic flare",
    meta: "16:9",
  },
  {
    id: "editorial",
    name: "Editorial",
    descriptor: "Quiet paper surfaces, one accent, generous whitespace.",
    swatches: ["muted", "primary", "sky", "emerald"],
    prompt:
      "editorial layout, matte paper texture, restrained palette, strong typographic hierarchy, soft daylight",
    meta: "4:5",
  },
  {
    id: "vivid",
    name: "Vivid Pop",
    descriptor: "Saturated accents on a dark matte canvas.",
    swatches: ["orange", "rose", "violet", "cyan"],
    prompt:
      "vivid pop illustration, saturated orange and violet accents, crisp shapes, flat matte shading, bold composition",
    meta: "1:1",
  },
]

export function StyleCardExample() {
  const [selectedId, setSelectedId] = React.useState<string | null>("cinematic")
  const [status, setStatus] = React.useState("Cinematic applied")

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PRESETS.map((preset) => (
          <StyleCard
            key={preset.id}
            name={preset.name}
            descriptor={preset.descriptor}
            badge={preset.badge}
            swatches={preset.swatches}
            prompt={preset.prompt}
            meta={preset.meta}
            selected={selectedId === preset.id}
            onSelectedChange={(selected) => {
              setSelectedId(selected ? preset.id : null)
              setStatus(selected ? `${preset.name} applied` : "No style applied")
            }}
            onCopyPrompt={() => setStatus(`Copied ${preset.name} prompt`)}
          />
        ))}
      </div>
      <StyleCard
        name="Locked preset"
        descriptor="Disabled cards keep the palette readable but take no actions."
        swatches={["muted", "muted", "brand"]}
        prompt="locked preset, actions unavailable"
        disabled
        className="opacity-60"
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs font-normal text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}

export default StyleCardExample
