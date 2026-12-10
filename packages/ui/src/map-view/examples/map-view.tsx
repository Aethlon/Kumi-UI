import * as React from "react"
import { Crosshair } from "@phosphor-icons/react"

import { MapView, type MapPin } from "@kumi/ui/map-view"

const PINS: MapPin[] = [
  { id: "p1", label: "North gate", x: 22, y: 28, value: "12.4k", meta: "SECTOR 01", tone: "sky" },
  { id: "p2", label: "Harbor depot", x: 52, y: 46, value: "8.1k", meta: "SECTOR 04", tone: "brand" },
  { id: "p3", label: "Ridge relay", x: 76, y: 68, value: "3.9k", meta: "SECTOR 07", tone: "emerald" },
  { id: "p4", label: "South yard", x: 38, y: 78, value: "5.2k", meta: "SECTOR 09", tone: "amber" },
]

export function MapViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("p2")
  const selected = PINS.find((pin) => pin.id === selectedId)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <MapView pins={PINS} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <Crosshair size={14} weight="light" aria-hidden="true" />
        {selected
          ? `${selected.label.toUpperCase()} / X ${selected.x} · Y ${selected.y} / ${selected.meta ?? ""}`
          : "NO PIN SELECTED"}
      </p>
    </div>
  )
}

export default MapViewExample
