import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  ArrowSquareOutIcon as ArrowSquareOut,
  DesktopIcon as Desktop,
  DeviceMobileIcon as DeviceMobile,
  LockIcon as Lock,
} from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type PreviewDevice = "desktop" | "mobile"

const DEVICES: {
  value: PreviewDevice
  label: string
  icon: typeof Desktop
}[] = [
  { value: "desktop", label: "Desktop", icon: Desktop },
  { value: "mobile", label: "Mobile", icon: DeviceMobile },
]

function LivePreview({
  url,
  srcDoc,
  title = "Preview",
  className,
  children,
}: {
  url?: string
  srcDoc?: string
  title?: string
  className?: string
  children?: React.ReactNode
}) {
  const [reloadKey, setReloadKey] = React.useState(0)
  const [device, setDevice] = React.useState<PreviewDevice>("desktop")
  const [loading, setLoading] = React.useState(true)
  const [spin, setSpin] = React.useState(0)
  const label = url ?? title
  const hasFrame = Boolean(srcDoc || url)

  React.useEffect(() => {
    setLoading(true)
    setSpin((turns) => turns + 1)
    const timer = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [reloadKey, url, srcDoc])

  const frameStyle: React.CSSProperties = {
    width: device === "mobile" ? "390px" : "100%",
    maxWidth: "100%",
    transitionDuration: "var(--duration-layout)",
    transitionTimingFunction: "var(--ease-smooth)",
  }

  return (
    <div
      data-slot="live-preview"
      className={cn(
        "flex w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 px-3 py-2">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-rx-rose" />
          <span className="size-2.5 rounded-full bg-rx-amber" />
          <span className="size-2.5 rounded-full bg-rx-emerald" />
        </span>

        <span className="flex shrink-0 items-center">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Back"
            disabled
          >
            <ArrowLeft size={14} weight="light" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Forward"
            disabled
          >
            <ArrowRight size={14} weight="light" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Reload preview"
            onClick={() => setReloadKey((key) => key + 1)}
            className="min-h-11 min-w-11 sm:min-h-0 sm:min-w-0"
          >
            <span
              aria-hidden
              className="inline-flex transition-transform duration-[600ms] ease-[var(--ease-smooth)]"
              style={{ transform: `rotate(${spin * 360}deg)` }}
            >
              <ArrowClockwise size={14} weight="light" />
            </span>
          </Button>
        </span>

        <span
          title={label}
          className="flex min-w-24 flex-1 items-center gap-1.5 rounded-full bg-muted px-3 py-1.5"
        >
          {url ? (
            <Lock size={11} weight="light" className="shrink-0 text-muted-foreground" />
          ) : (
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
            />
          )}
          <span
            contentEditable={false}
            suppressContentEditableWarning
            className="block min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground"
          >
            {label}
          </span>
        </span>

        <div
          role="group"
          aria-label="Preview device"
          className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-muted p-0.5"
        >
          {DEVICES.map((item) => {
            const active = device === item.value
            const ItemIcon = item.icon
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setDevice(item.value)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0",
                  active
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <ItemIcon size={14} weight="light" />
                {item.label}
              </button>
            )
          })}
        </div>

        {url ? (
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Open in new tab"
            render={<a href={url} target="_blank" rel="noreferrer" />}
            className="min-h-11 min-w-11 sm:min-h-0 sm:min-w-0"
          >
            <ArrowSquareOut size={14} weight="light" />
          </Button>
        ) : null}
      </div>

      <div className="relative overflow-hidden bg-muted/40 px-3 py-3 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:14px_14px]">
        <div className="flex justify-center">
          {hasFrame ? (
            <iframe
              key={reloadKey}
              title={title}
              src={url}
              srcDoc={srcDoc}
              sandbox="allow-scripts allow-same-origin"
              style={frameStyle}
              className="h-56 rounded-lg bg-background shadow-[var(--shadow-surface)] transition-[width] motion-reduce:transition-none"
            />
          ) : (
            <div
              style={frameStyle}
              className="flex h-56 items-center justify-center overflow-hidden rounded-lg bg-background p-4 shadow-[var(--shadow-surface)] transition-[width] motion-reduce:transition-none"
            >
              {children ?? (
                <p className="font-dotmatrix text-xs text-muted-foreground">
                  NOTHING TO PREVIEW
                </p>
              )}
            </div>
          )}
        </div>

        <span role="status" className="sr-only">
          {loading ? "Loading preview" : "Preview loaded"}
        </span>

        <div
          aria-hidden
          style={{ position: "absolute" }}
          className={cn(
            "shimmer-surface pointer-events-none inset-0 z-10 overflow-hidden transition-opacity duration-[var(--duration-exit)] ease-[var(--ease-exit)]",
            loading ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="flex flex-col gap-2.5 p-4">
            <div className="h-3 w-2/5 rounded bg-background/70" />
            <div className="h-2.5 w-3/4 rounded bg-background/50" />
            <div className="h-2.5 w-1/2 rounded bg-background/50" />
            <div className="h-2.5 w-2/3 rounded bg-background/50" />
          </div>
        </div>
      </div>
    </div>
  )
}

export { LivePreview }
