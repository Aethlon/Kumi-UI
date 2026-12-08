import { useEffect, useState, type CSSProperties } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

import { cn } from "@/lib/utils"

/*
 * TokenPlayground — a live design-token editor for Kumi.
 * The sliders/buttons override --radius, the root font size and --brand
 * so every component on the stage re-derives its geometry and hue live.
 */

type ScaleValue = "100%" | "112.5%" | "125%"

const SCALE_OPTIONS: ScaleValue[] = ["100%", "112.5%", "125%"]

const SWATCHES = [
  { name: "violet", value: "#8b7cff" },
  { name: "teal", value: "#2bb8a9" },
  { name: "azure", value: "#3b82f6" },
  { name: "rose", value: "#e58ab0" },
  { name: "amber", value: "#d9a441" },
]

function TokenPlayground() {
  const [radius, setRadius] = useState(12)
  const [scale, setScale] = useState<ScaleValue>("100%")
  const [hue, setHue] = useState(SWATCHES[0].value)

  useEffect(() => {
    document.documentElement.style.fontSize = scale
    return () => {
      document.documentElement.style.fontSize = ""
    }
  }, [scale])

  return (
    <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Token playground</h2>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          R {radius}PX / SCALE {scale} / HUE {hue.toUpperCase()}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-micro">Radius</p>
              <span className="font-dotmatrix text-xs text-foreground">
                {radius}px
              </span>
            </div>
            <Slider
              aria-label="Radius"
              min={0}
              max={16}
              step={1}
              value={radius}
              onValueChange={(
                value: number | readonly number[],
              ) => {
                if (Array.isArray(value)) setRadius(value[0] ?? 12)
              }}
            />
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-micro">Type scale</p>
            <ToggleGroup
              className="w-full"
              value={[scale]}
              onValueChange={(values: string[]) => {
                const next = values[0]
                if (next === "100%" || next === "112.5%" || next === "125%") {
                  setScale(next)
                }
              }}
            >
              {SCALE_OPTIONS.map((option) => (
                <ToggleGroupItem
                  key={option}
                  value={option}
                  className="flex-1"
                >
                  {option}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <p className="text-xs font-normal text-muted-foreground">
              (applies to whole page)
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-micro">Accent hue</p>
            <div className="flex items-center gap-3">
              {SWATCHES.map((swatch) => (
                <button
                  key={swatch.value}
                  type="button"
                  aria-label={swatch.name}
                  aria-pressed={hue === swatch.value}
                  onClick={() => setHue(swatch.value)}
                  className={cn(
                    "size-6 rounded-full transition-[transform,box-shadow,outline-color] duration-200 ease-[var(--ease-snappy)] hover:scale-[1.015] active:scale-[0.985] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    hue === swatch.value &&
                      "ring-2 ring-foreground ring-offset-2 ring-offset-card",
                  )}
                  style={{ backgroundColor: swatch.value }}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col gap-6 rounded-2xl bg-muted/40 p-6"
          style={
            {
              "--radius": `${radius}px`,
              "--brand": hue,
            } as CSSProperties
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge className="bg-brand/10 font-dotmatrix text-brand">
              LIVE
            </Badge>
            <div className="flex items-center gap-2">
              <Button>Deploy</Button>
              <Button variant="secondary">Docs</Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Relay A013F</CardTitle>
              <CardDescription>Uplink telemetry, live feed</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-dotmatrix text-sm text-foreground">
                #A013F / 00:04:12
              </p>
              <p className="mt-1 text-xs font-normal text-muted-foreground">
                37.77° N · 122.41° W · 128 online
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tp-endpoint">Endpoint</Label>
            <Input
              id="tp-endpoint"
              className="bg-muted/60"
              placeholder="relay-0420.kumi.dev"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="tp-live-sync">Live sync</Label>
            <Switch id="tp-live-sync" defaultChecked />
          </div>

          <Timeline>
            <TimelineItem>
              <TimelineMarker data-active />
              <TimelineContent>
                <TimelineTime>00:04:12</TimelineTime>
                <TimelineTitle>Deploy staged</TimelineTitle>
                <TimelineDescription>
                  Artifacts checksummed and signed.
                </TimelineDescription>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMarker />
              <TimelineContent>
                <TimelineTime>00:02:47</TimelineTime>
                <TimelineTitle>Dependency graph built</TimelineTitle>
                <TimelineDescription>
                  142 edges, no cycles.
                </TimelineDescription>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMarker />
              <TimelineContent>
                <TimelineTime>00:00:00</TimelineTime>
                <TimelineTitle>Run queued</TimelineTitle>
                <TimelineDescription>
                  Waiting on relay handshake.
                </TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </div>
      </div>
    </div>
  )
}

export { TokenPlayground }
