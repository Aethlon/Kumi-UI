import { Compass, MapPin as MapPinIcon } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { mapViewVariants, type MapViewVariantProps } from "./map-view.variants"
import type { MapPin, MapTone, MapViewProps } from "./map-view.types"

const TONE_TEXT: Record<MapTone, string> = {
  sky: "text-rx-sky",
  emerald: "text-rx-emerald",
  amber: "text-rx-amber",
  rose: "text-rx-rose",
  violet: "text-rx-violet",
  cyan: "text-rx-cyan",
  orange: "text-rx-orange",
  brand: "text-brand",
  muted: "text-muted-foreground",
}

const clamp = (value: number) => Math.min(100, Math.max(0, value))

function MapView({
  pins,
  selectedId,
  onSelect,
  showLabels = true,
  showRoute = true,
  emptyTitle = "No pins placed",
  emptyDescription = "Pins you add will appear on this surface.",
  className,
  variant,
  size,
  children,
  ...props
}: MapViewProps & MapViewVariantProps) {
  const resolvedPins = pins ?? []
  const routePoints = resolvedPins.map((pin) => `${clamp(pin.x)},${clamp(pin.y)}`).join(" ")

  const renderPin = (pin: MapPin) => {
    const selected = selectedId === pin.id
    const interactive = Boolean(onSelect)
    const label = pin.value ? `${pin.label}, ${pin.value}` : pin.label
    const body = (
      <>
        <span
          className={cn(
            "grid size-8 place-items-center rounded-full border border-border/35 bg-card shadow-[var(--shadow-surface)] transition-[border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            interactive && "group-hover:scale-105 group-focus-visible:scale-105",
            selected && "border-brand ring-2 ring-brand/50",
          )}
        >
          <MapPinIcon size={16} weight="light" aria-hidden="true" className={TONE_TEXT[pin.tone ?? "brand"]} />
        </span>
        {showLabels ? (
          <span className="flex max-w-28 items-center gap-1 truncate rounded-md border border-border/35 bg-card px-1.5 py-0.5 text-[0.65rem] font-normal text-foreground shadow-[var(--shadow-surface)]">
            <span className="truncate">{pin.label}</span>
            {pin.value ? <span className="font-dotmatrix text-muted-foreground tabular-nums">{pin.value}</span> : null}
          </span>
        ) : null}
      </>
    )
    const pinClass =
      "group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 focus-visible:outline-none"
    if (interactive) {
      return (
        <button
          key={pin.id}
          type="button"
          data-slot="map-view-pin"
          aria-label={label}
          aria-current={selected ? "true" : undefined}
          onClick={() => onSelect?.(pin.id, pin)}
          style={{ left: `${clamp(pin.x)}%`, top: `${clamp(pin.y)}%` }}
          className={cn(pinClass, "rounded-full focus-visible:ring-3 focus-visible:ring-ring/50")}
        >
          {body}
        </button>
      )
    }
    return (
      <span
        key={pin.id}
        data-slot="map-view-pin"
        role="img"
        aria-label={label}
        style={{ left: `${clamp(pin.x)}%`, top: `${clamp(pin.y)}%` }}
        className={pinClass}
      >
        {body}
      </span>
    )
  }

  return (
    <div data-slot="map-view" className={cn(mapViewVariants({ variant, size }), className)} {...props}>
      {resolvedPins.length === 0 ? (
        children ?? (
          <div className="absolute inset-0 grid place-items-center px-4">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <MapPinIcon size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
              <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
              <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
            </div>
          </div>
        )
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <circle cx="28" cy="38" r="16" fill="none" stroke="var(--border)" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
            <circle cx="72" cy="64" r="20" fill="none" stroke="var(--border)" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
            {showRoute && resolvedPins.length > 1 ? (
              <polyline
                points={routePoints}
                fill="none"
                stroke="var(--brand)"
                strokeWidth="1"
                strokeDasharray="3 2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                opacity="0.7"
              />
            ) : null}
          </svg>
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-md border border-border/35 bg-card px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground shadow-[var(--shadow-surface)]"
          >
            <Compass size={12} weight="light" />
            N
          </span>
          {resolvedPins.map(renderPin)}
        </>
      )}
    </div>
  )
}

export { MapView }
