import { useState } from "react"

import { Button } from "@kumi/ui/button"
import {
  PageBuilderBar,
  type PageBuilderDevice,
  type PageBuilderPublishState,
  type PageBuilderSaveState,
  type PageBuilderZoom,
} from "@kumi/ui/page-builder-bar"

const DEVICE_WIDTH: Record<PageBuilderDevice, string> = {
  desktop: "w-full max-w-xl",
  tablet: "w-full max-w-sm",
  mobile: "w-[min(390px,100%)]",
}

export default function PageBuilderBarDemo() {
  const [device, setDevice] = useState<PageBuilderDevice>("desktop")
  const [zoom, setZoom] = useState<PageBuilderZoom>(100)
  const [preview, setPreview] = useState(false)
  const [publishState, setPublishState] = useState<PageBuilderPublishState>("idle")
  const [saveState, setSaveState] = useState<PageBuilderSaveState>("saved")
  const [past, setPast] = useState(2)
  const [future, setFuture] = useState(0)

  const makeEdit = () => {
    setPast((value) => value + 1)
    setFuture(0)
    setSaveState("unsaved")
    setPublishState("idle")
  }

  const saveNow = () => setSaveState("saved")

  const undo = () => {
    setPast((value) => Math.max(0, value - 1))
    setFuture((value) => value + 1)
  }

  const redo = () => {
    setFuture((value) => Math.max(0, value - 1))
    setPast((value) => value + 1)
  }

  return (
    <div className="grid w-full min-w-0 gap-3">
      <PageBuilderBar
        title="Spring launch landing page"
        device={device}
        zoom={zoom}
        preview={preview}
        publishState={publishState}
        saveState={saveState}
        savedAt="12:04"
        canUndo={past > 0}
        canRedo={future > 0}
        onDeviceChange={setDevice}
        onZoomChange={setZoom}
        onPreviewChange={setPreview}
        onPublishStateChange={setPublishState}
        onUndo={undo}
        onRedo={redo}
      />

      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={makeEdit}>
          Make an edit
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={saveNow}
          disabled={saveState === "saved"}
        >
          Mark saved
        </Button>
      </div>

      <div className="flex min-h-44 min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-border/35 bg-muted/30 p-4">
        <div
          className={
            "flex aspect-[16/10] min-w-0 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-card transition-[width,transform] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none " +
            DEVICE_WIDTH[device]
          }
          style={{ transform: `scale(${0.7 + (zoom / 100) * 0.3})` }}
        >
          <span className="px-3 text-center font-dotmatrix text-xs text-muted-foreground">
            {preview ? "PREVIEW" : "EDITING"} · {device.toUpperCase()} · {zoom}%
          </span>
        </div>
      </div>

      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        DEVICE {device.toUpperCase()} · ZOOM {zoom}% · PREVIEW {preview ? "ON" : "OFF"} · UNDO{" "}
        {past} / REDO {future} · {publishState.toUpperCase()}
      </p>
    </div>
  )
}
