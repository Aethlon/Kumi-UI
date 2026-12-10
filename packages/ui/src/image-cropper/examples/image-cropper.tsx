import * as React from "react"

import { ImageCropper, type ImageCropRect } from "@kumi/ui/image-cropper"
import { Button } from "@kumi/ui/button"

const SAMPLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%231d1d22'/%3E%3Ccircle cx='400' cy='280' r='120' fill='%233b82f6'/%3E%3Crect x='180' y='420' width='440' height='24' fill='%23f4f4f5'/%3E%3C/svg%3E"

export default function ImageCropperExample() {
  const [useSample, setUseSample] = React.useState(true)
  const [crop, setCrop] = React.useState<ImageCropRect | null>(null)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <ImageCropper
        src={useSample ? SAMPLE : undefined}
        alt={useSample ? "Sample artwork used for cropping" : ""}
        onCropChange={setCrop}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={!useSample}
          onClick={() => setUseSample((value) => !value)}
        >
          {useSample ? "Show empty stage" : "Load sample image"}
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {crop ? `W ${Math.round(crop.width)}% · H ${Math.round(crop.height)}%` : "—"}
        </span>
      </div>
    </div>
  )
}
