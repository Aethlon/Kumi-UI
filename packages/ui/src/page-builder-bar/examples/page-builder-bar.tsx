import { useEffect, useState } from "react"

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

interface Step {
  device: PageBuilderDevice
  saveState: PageBuilderSaveState
  preview: boolean
  /** An edit lands on this step, so undo history grows with it. */
  edit?: boolean
}

const STEPS: Step[] = [
  { device: "desktop", saveState: "saved", preview: false },
  { device: "tablet", saveState: "unsaved", preview: false, edit: true },
  { device: "mobile", saveState: "saving", preview: true },
  { device: "desktop", saveState: "saved", preview: true },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: a deterministic editing loop — an edit lands, the page
   saves, the preview flips on — stepping every 2.6s. It pauses on
   hover/focus and hands over permanently on the first interaction. */
export default function PageBuilderBarDemo() {
  const [device, setDevice] = useState<PageBuilderDevice>("desktop")
  const [zoom, setZoom] = useState<PageBuilderZoom>(100)
  const [preview, setPreview] = useState(false)
  const [publishState, setPublishState] = useState<PageBuilderPublishState>("idle")
  const [saveState, setSaveState] = useState<PageBuilderSaveState>("saved")
  const [past, setPast] = useState(2)
  const [future, setFuture] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false)

  useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    let step = 0
    const timer = window.setInterval(() => {
      step = (step + 1) % STEPS.length
      const next = STEPS[step]
      if (!next) return
      setDevice(next.device)
      setSaveState(next.saveState)
      setPreview(next.preview)
      setPublishState("idle")
      if (next.edit) {
        setPast((value) => value + 1)
        setFuture(0)
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const undo = () => {
    setPast((value) => Math.max(0, value - 1))
    setFuture((value) => value + 1)
  }

  const redo = () => {
    setFuture((value) => Math.max(0, value - 1))
    setPast((value) => value + 1)
  }

  return (
    <div
      className="grid w-full min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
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
