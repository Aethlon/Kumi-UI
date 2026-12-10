import { useState } from "react"
import { Stack } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Button } from "@kumi/ui/button"
import { SurfaceWell } from "@kumi/ui/surface-well"

type Tone = "default" | "deep" | "accent"

const TONES: { value: Tone; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "deep", label: "Deep" },
  { value: "accent", label: "Accent" },
]

export default function SurfaceWellDemo() {
  const [tone, setTone] = useState<Tone>("default")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {TONES.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={tone === option.value ? "default" : "outline"}
            aria-pressed={tone === option.value}
            onClick={() => setTone(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Tone / {tone}
        </span>
      </div>
      <SurfaceWell
        variant={tone}
        active
        icon={<Stack size={16} weight="light" aria-hidden />}
        label="Relay group"
        meta="INLET 02"
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground">GROUP / A-01</span>
        }
      >
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <span className="min-w-0 text-sm font-normal text-foreground">
            Secondary telemetry sits quietly inside the well.
          </span>
        </div>
      </SurfaceWell>
    </div>
  )
}
