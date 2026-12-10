import { useState } from "react"
import { Anchor, Compass, Globe, Lightning, Rocket, Sun } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { LogoStrip } from "@kumi/ui/logo-strip"

const LOGOS = [
  { id: "aethlon", name: "Aethlon", mark: <Globe size={16} weight="light" aria-hidden /> },
  { id: "northwind", name: "Northwind", mark: <Compass size={16} weight="light" aria-hidden /> },
  { id: "helios", name: "Helios", mark: <Sun size={16} weight="light" aria-hidden /> },
  { id: "anchorline", name: "Anchorline", mark: <Anchor size={16} weight="light" aria-hidden /> },
  { id: "orbital", name: "Orbital", mark: <Rocket size={16} weight="light" aria-hidden /> },
  { id: "volt", name: "Volt", mark: <Lightning size={16} weight="light" aria-hidden /> },
]

export default function LogoStripDemo() {
  const [framed, setFramed] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>("aethlon")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={framed ? "default" : "outline"}
          aria-pressed={framed}
          onClick={() => setFramed((value) => !value)}
        >
          Framed band
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Selected / {LOGOS.find((logo) => logo.id === selectedId)?.name ?? "None"}
        </span>
      </div>
      <LogoStrip
        label="Trusted by operators at"
        variant={framed ? "framed" : "default"}
        logos={LOGOS}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </div>
  )
}
