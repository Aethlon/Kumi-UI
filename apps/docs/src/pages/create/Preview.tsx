import { useState, type CSSProperties } from "react"

import { TriangleAlertIcon as Warning } from "@kumi/icons"

import { Alert, AlertDescription, AlertTitle } from "@kumi/ui/alert"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@kumi/ui/card"
import { Input } from "@kumi/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { Switch } from "@kumi/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"
import { cn } from "@kumi/utils"

import { formatRem, type BuilderState } from "./theme"

/*
 * The live stage. Real Kumi components render under a scoped variable map
 * (see theme.ts previewVars) — the stage root carries every semantic var
 * as an inline custom property, so each control retints the whole surface
 * instantly and nothing leaks into the surrounding docs chrome.
 */

const BARS = [
  { label: "Mon", value: 42, className: "bg-rx-sky" },
  { label: "Tue", value: 68, className: "bg-rx-emerald" },
  { label: "Wed", value: 54, className: "bg-rx-violet" },
  { label: "Thu", value: 81, className: "bg-rx-cyan" },
  { label: "Fri", value: 63, className: "bg-rx-amber" },
  { label: "Sat", value: 37, className: "bg-rx-orange" },
  { label: "Sun", value: 74, className: "bg-rx-rose" },
] as const

const TELEMETRY = [
  { label: "Run", value: "#A013F" },
  { label: "Started", value: "08:42:17" },
  { label: "Elapsed", value: "1,284ms" },
  { label: "Progress", value: "68%" },
] as const

export function Preview({
  state,
  vars,
}: {
  state: BuilderState
  vars: Record<string, string>
}) {
  const [tab, setTab] = useState("overview")
  const [workspace, setWorkspace] = useState("Acme workspace")
  const [liveUpdates, setLiveUpdates] = useState(true)
  const compact = state.density === "compact"

  return (
    <div
      data-create-preview={state.mode}
      style={vars as CSSProperties}
      className="rounded-2xl bg-background p-4 text-foreground shadow-[var(--shadow-card)] ring-1 ring-border/40 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-normal">Acme workspace</p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-brand/10 text-brand">
            <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
            LIVE
          </Badge>
          <Badge variant="secondary">68%</Badge>
        </div>
      </div>

      <Tabs
        value={tab}
        onValueChange={(value) => setTab(String(value))}
        className={cn("mt-4", compact ? "gap-3" : "gap-4")}
      >
        <TabsList aria-label="Preview sections" className="w-full max-w-full">
          <TabsTrigger value="overview" className="min-h-11 flex-1 sm:min-h-8">
            Overview
          </TabsTrigger>
          <TabsTrigger value="settings" className="min-h-11 flex-1 sm:min-h-8">
            Settings
          </TabsTrigger>
          <TabsTrigger value="actions" className="min-h-11 flex-1 sm:min-h-8">
            Actions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card size={compact ? "sm" : "default"} className="mt-1">
            <CardHeader>
              <CardTitle>Run telemetry</CardTitle>
              <CardDescription>
                Every bar reads a reactive hue; retint one and watch its bar
                follow.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                {TELEMETRY.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <dt className="text-xs font-normal text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 truncate font-dotmatrix text-xs text-foreground tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div
                aria-hidden
                className="mt-4 flex h-24 items-end gap-2 border-b border-border/40 pb-px"
              >
                {BARS.map((bar) => (
                  <div key={bar.label} className="flex min-w-0 flex-1 flex-col justify-end gap-1.5">
                    <div
                      className={cn(
                        "w-full rounded-t-md transition-[height,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        bar.className,
                      )}
                      style={{ height: `${bar.value * 0.84}px` }}
                    />
                  </div>
                ))}
              </div>
              <div aria-hidden className="mt-1.5 flex gap-2">
                {BARS.map((bar) => (
                  <span
                    key={bar.label}
                    className="min-w-0 flex-1 text-center font-dotmatrix text-[0.6rem] text-muted-foreground"
                  >
                    {bar.label.slice(0, 1)}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <div className="flex flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] ring-1 ring-border/35">
            <div className="flex flex-col gap-2">
              <label htmlFor="create-preview-workspace" className="text-sm font-normal">
                Workspace name
              </label>
              <Input
                id="create-preview-workspace"
                value={workspace}
                onChange={(e) => setWorkspace(e.target.value)}
                placeholder="Acme Inc."
              />
            </div>
            <div className="flex min-h-11 items-center justify-between gap-3">
              <label htmlFor="create-preview-updates" className="text-sm font-normal">
                Live updates
              </label>
              <Switch
                id="create-preview-updates"
                checked={liveUpdates}
                onCheckedChange={(value) => setLiveUpdates(value === true)}
              />
            </div>
            <Progress value={68} className="w-full">
              <ProgressLabel className="font-normal">Indexing assets</ProgressLabel>
              <ProgressValue className="font-dotmatrix">
                {(_, value) => `${String(value ?? 0)}%`}
              </ProgressValue>
            </Progress>
          </div>
        </TabsContent>

        <TabsContent value="actions">
          <div className="flex flex-col gap-4">
            <Alert className="rounded-xl border border-border/35 bg-muted/50 px-4 py-3">
              <Warning weight="light" aria-hidden />
              <AlertTitle>One brand hue, seven signals</AlertTitle>
              <AlertDescription>
                Chrome stays on the neutral ladder; only dots, bars and
                badges carry the reactive hues.
              </AlertDescription>
            </Alert>
            <Alert
              variant="destructive"
              className="rounded-xl border border-border/35 bg-muted/50 px-4 py-3"
            >
              <Warning weight="light" aria-hidden />
              <AlertTitle>Run needs you</AlertTitle>
              <AlertDescription>
                Destructive reads --rx-rose, so recolouring rose retints
                this alert and every error state with it.
              </AlertDescription>
            </Alert>
          </div>
        </TabsContent>
      </Tabs>

      <div className={cn("flex flex-wrap items-center gap-2", compact ? "mt-3" : "mt-4")}>
        <Button size="sm" className="min-h-11 sm:min-h-7">
          Save changes
        </Button>
        <Button variant="secondary" size="sm" className="min-h-11 sm:min-h-7">
          Secondary
        </Button>
        <Button variant="outline" size="sm" className="min-h-11 sm:min-h-7">
          Outline
        </Button>
        <Button variant="ghost" size="sm" className="min-h-11 sm:min-h-7">
          Ghost
        </Button>
        <Button variant="destructive" size="sm" className="min-h-11 sm:min-h-7">
          Destructive
        </Button>
        <Button variant="link" size="sm" className="min-h-11 sm:min-h-7">
          Learn more
        </Button>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
        <span>r {formatRem(state.radius)}</span>
        <span aria-hidden>·</span>
        <span>
          {state.mode} · {state.density}
        </span>
        <span aria-hidden>·</span>
        <span>--font-sans scoped</span>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-3 rounded-full ring-1 ring-border/40"
            style={{ backgroundColor: "var(--popover)" }}
          />
          menu {state.menuColor} · {state.menuAccent}
        </span>
      </p>
    </div>
  )
}
