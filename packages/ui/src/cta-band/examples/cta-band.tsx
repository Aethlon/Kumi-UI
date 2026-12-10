import { useState } from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CtaBand } from "@kumi/ui/cta-band"

type Surface = "default" | "brand"

export default function CtaBandDemo() {
  const [surface, setSurface] = useState<Surface>("default")
  const [clicks, setClicks] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "brand"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={surface === value ? "default" : "outline"}
            aria-pressed={surface === value}
            onClick={() => setSurface(value)}
          >
            {value === "default" ? "Muted" : "Brand"}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Clicks / {clicks}
        </span>
      </div>
      <CtaBand
        variant={surface}
        eyebrow="Get started"
        title="Ship the next relay tonight"
        description="One matte band, two actions, zero gradient. The primary action carries the intent."
        meta="TRIAL / 14 DAYS · NO CARD"
        primaryAction={
          <Button
            type="button"
            variant={surface === "brand" ? "secondary" : "default"}
            onClick={() => setClicks((value) => value + 1)}
          >
            Start free
            <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
          </Button>
        }
        secondaryAction={
          <Button type="button" variant={surface === "brand" ? "ghost" : "outline"}>
            Talk to us
          </Button>
        }
      />
    </div>
  )
}
