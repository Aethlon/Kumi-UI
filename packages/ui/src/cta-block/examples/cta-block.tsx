import { useEffect, useState } from "react"

import { Button } from "@kumi/ui/button"
import { CtaBlock } from "@kumi/ui/cta-block"
import { useDemoValues } from "@kumi/ui/playground"

type Surface = "flat" | "tonal"

const SURFACES: Surface[] = ["flat", "tonal"]

export function CtaBlockExample() {
  const v = useDemoValues<{ surface: Surface; disabled: boolean }>("cta-block")
  const [surface, setSurface] = useState<Surface>(v.surface)
  const [disabled, setDisabled] = useState(v.disabled)
  const [primaryClicks, setPrimaryClicks] = useState(0)
  const [secondaryClicks, setSecondaryClicks] = useState(0)

  useEffect(() => {
    setSurface(v.surface)
  }, [v.surface])

  useEffect(() => {
    setDisabled(v.disabled)
  }, [v.disabled])

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="font-dotmatrix text-xs text-muted-foreground">SURFACE</span>
        {SURFACES.map((value) => (
          <Button
            key={value}
            size="sm"
            variant={surface === value ? "secondary" : "ghost"}
            aria-pressed={surface === value}
            onClick={() => setSurface(value)}
          >
            {value}
          </Button>
        ))}
        <Button
          size="sm"
          variant={disabled ? "secondary" : "ghost"}
          aria-pressed={disabled}
          onClick={() => setDisabled((current) => !current)}
        >
          Actions disabled
        </Button>
      </div>

      <CtaBlock
        surface={surface}
        disabled={disabled}
        eyebrow="START IN MINUTES"
        title="Ship your next agent workflow today"
        description="Compose the band, wire the primary action, and let the secondary ghost link carry the quieter path — no gradient fill needed."
        primaryLabel="Get started"
        onPrimaryClick={() => setPrimaryClicks((count) => count + 1)}
        secondaryLabel="Talk to sales"
        onSecondaryClick={() => setSecondaryClicks((count) => count + 1)}
        meta={`PRIMARY CLICKS · ${primaryClicks} — SECONDARY CLICKS · ${secondaryClicks}`}
      />
    </div>
  )
}

export default CtaBlockExample
