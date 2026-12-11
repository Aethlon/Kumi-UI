import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  Loader2Icon as CircleNotch,
  DesktopIcon as Desktop,
  DeviceMobileIcon as DeviceMobile,
  DeviceTabletIcon as DeviceTablet,
  UploadSimpleIcon as UploadSimple,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select"
import { Separator } from "../separator/separator"
import { Switch } from "../switch/switch"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import {
  pageBuilderBarVariants,
  type PageBuilderBarVariantProps,
} from "./page-builder-bar.variants"
import type {
  PageBuilderBarProps,
  PageBuilderDevice,
  PageBuilderPublishState,
  PageBuilderSaveState,
  PageBuilderZoom,
} from "./page-builder-bar.types"

const DEVICES: { value: PageBuilderDevice; label: string; Icon: PhosphorIcon }[] = [
  { value: "desktop", label: "Desktop", Icon: Desktop },
  { value: "tablet", label: "Tablet", Icon: DeviceTablet },
  { value: "mobile", label: "Mobile", Icon: DeviceMobile },
]

const ZOOMS: PageBuilderZoom[] = [50, 75, 100, 150]

const SAVE_META: Record<PageBuilderSaveState, { label: string; dot: string }> = {
  saved: { label: "Saved", dot: "bg-rx-emerald" },
  saving: { label: "Saving", dot: "bg-rx-amber" },
  unsaved: { label: "Unsaved changes", dot: "bg-rx-amber" },
  error: { label: "Save failed", dot: "bg-rx-rose" },
}

function PageBuilderBar({
  title = "Untitled page",
  device,
  defaultDevice = "desktop",
  onDeviceChange,
  zoom,
  defaultZoom = 100,
  onZoomChange,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  preview,
  defaultPreview = false,
  onPreviewChange,
  previewLabel = "Preview",
  publishState,
  defaultPublishState = "idle",
  onPublishStateChange,
  onPublish,
  publishLabel = "Publish",
  publishingLabel = "Publishing…",
  publishedLabel = "Published",
  publishDelayMs = 1200,
  saveState,
  defaultSaveState = "saved",
  savedAt = "12:04",
  disabled = false,
  className,
  variant,
  size,
  ...props
}: PageBuilderBarProps & PageBuilderBarVariantProps) {
  const [internalDevice, setInternalDevice] = React.useState<PageBuilderDevice>(defaultDevice)
  const [internalZoom, setInternalZoom] = React.useState<PageBuilderZoom>(defaultZoom)
  const [internalPreview, setInternalPreview] = React.useState(defaultPreview)
  const [internalPublish, setInternalPublish] =
    React.useState<PageBuilderPublishState>(defaultPublishState)
  const [internalSave] = React.useState<PageBuilderSaveState>(defaultSaveState)
  const publishTimer = React.useRef<ReturnType<typeof setTimeout>>(null)

  const currentDevice = device ?? internalDevice
  const currentZoom = zoom ?? internalZoom
  const currentPreview = preview ?? internalPreview
  const currentPublish = publishState ?? internalPublish
  const currentSave = saveState ?? internalSave
  const saveMeta = SAVE_META[currentSave]

  React.useEffect(
    () => () => {
      if (publishTimer.current) clearTimeout(publishTimer.current)
    },
    [],
  )

  function changeDevice(next: PageBuilderDevice) {
    if (device === undefined) setInternalDevice(next)
    onDeviceChange?.(next)
  }

  function changeZoom(next: PageBuilderZoom) {
    if (zoom === undefined) setInternalZoom(next)
    onZoomChange?.(next)
  }

  function changePreview(next: boolean) {
    if (preview === undefined) setInternalPreview(next)
    onPreviewChange?.(next)
  }

  function notifyPublish(next: PageBuilderPublishState) {
    if (publishState === undefined) setInternalPublish(next)
    onPublishStateChange?.(next)
  }

  function startPublish() {
    if (disabled || currentPublish === "publishing") return
    onPublish?.()
    notifyPublish("publishing")
    if (publishTimer.current) clearTimeout(publishTimer.current)
    publishTimer.current = setTimeout(() => {
      notifyPublish("published")
    }, publishDelayMs)
  }

  return (
    <div
      role="toolbar"
      aria-label="Page builder"
      aria-orientation="horizontal"
      data-slot="page-builder-bar"
      data-publish-state={currentPublish}
      data-save-state={currentSave}
      className={cn(pageBuilderBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
        {/* Title + save status: title truncates, the bar wraps instead of overflowing. */}
        <div className="flex min-w-0 flex-1 basis-40 items-center gap-2.5">
          <div className="min-w-0 leading-tight">
            <p
              title={title}
              className="truncate text-sm font-normal text-foreground"
            >
              {title}
            </p>
            <p
              data-slot="page-builder-bar-save-status"
              aria-live="polite"
              className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
            >
              <span
                aria-hidden
                className={cn(
                  "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  saveMeta.dot,
                )}
              />
              <span className="truncate">
                {saveMeta.label}
                {currentSave === "saved" && savedAt ? ` · ${savedAt}` : ""}
              </span>
            </p>
          </div>
        </div>

        {/* Device, history and zoom cluster. */}
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <ToggleGroup
            aria-label="Preview device"
            variant="outline"
            size="sm"
            value={[currentDevice]}
            disabled={disabled}
            onValueChange={(values) => {
              const next = values[0] as PageBuilderDevice | undefined
              if (next) changeDevice(next)
            }}
            className="shrink-0"
          >
            {DEVICES.map(({ value, label, Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={label}
                title={label}
                className="focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Icon size={16} weight="light" aria-hidden />
                <span className="hidden sm:inline">{label}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <Separator
            orientation="vertical"
            className="mx-0.5 hidden h-6 bg-border/35 sm:block"
          />

          <span className="flex items-center gap-1">
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Undo"
              disabled={disabled || !canUndo}
              onClick={onUndo}
              className="focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ArrowCounterClockwise size={16} weight="light" aria-hidden />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Redo"
              disabled={disabled || !canRedo}
              onClick={onRedo}
              className="focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ArrowClockwise size={16} weight="light" aria-hidden />
            </Button>
          </span>

          <Separator
            orientation="vertical"
            className="mx-0.5 hidden h-6 bg-border/35 sm:block"
          />

          <Select
            value={`${currentZoom}%`}
            disabled={disabled}
            onValueChange={(value) => {
              const next = Number(String(value).replace("%", "")) as PageBuilderZoom
              if (ZOOMS.includes(next)) changeZoom(next)
            }}
          >
            <SelectTrigger
              size="sm"
              aria-label="Zoom"
              className="w-20 shrink-0 font-dotmatrix tabular-nums focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ZOOMS.map((value) => (
                <SelectItem key={value} value={`${value}%`}>
                  {value}%
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preview + publish cluster. */}
        <div className="ml-auto flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          <span className="flex shrink-0 items-center gap-2">
            <Switch
              size="sm"
              aria-label={previewLabel}
              checked={currentPreview}
              disabled={disabled}
              onCheckedChange={changePreview}
            />
            <span className="text-sm font-normal text-foreground">{previewLabel}</span>
          </span>

          {currentPublish === "published" ? (
            <Badge
              variant="outline"
              className="s02-pop-in shrink-0 motion-reduce:animate-none"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
              Live
            </Badge>
          ) : null}

          <Button
            type="button"
            size="sm"
            variant={currentPublish === "published" ? "secondary" : "default"}
            disabled={disabled || currentPublish === "publishing"}
            onClick={startPublish}
            aria-live="polite"
            className="shrink-0 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span
              key={currentPublish}
              className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none"
            >
            {currentPublish === "publishing" ? (
              <>
                <CircleNotch
                  size={16}
                  weight="light"
                  aria-hidden
                  className="animate-spin motion-reduce:animate-none"
                />
                {publishingLabel}
              </>
            ) : currentPublish === "published" ? (
              <>
                <Check size={16} weight="light" aria-hidden />
                {publishedLabel}
              </>
            ) : (
              <>
                <UploadSimple size={16} weight="light" aria-hidden />
                {publishLabel}
              </>
            )}
            </span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export { PageBuilderBar }
