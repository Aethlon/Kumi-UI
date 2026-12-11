import * as React from "react"
import { SettingsIcon as Gear } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Switch } from "../switch/switch"
import { settingsViewVariants, type SettingsViewVariantProps } from "./settings-view.variants"
import type { SettingsViewProps, SettingsViewRow, SettingsViewSection } from "./settings-view.types"

const DEFAULT_SECTIONS: SettingsViewSection[] = [
  {
    id: "workspace",
    title: "Workspace",
    description: "Defaults for everyone in this workspace.",
    rows: [
      { id: "deploys", label: "Auto-deploy on merge", description: "Ship main after checks pass", checked: true },
      { id: "previews", label: "Preview environments", description: "Ephemeral URL per pull request", checked: true },
      { id: "compact", label: "Compact density", description: "Locked by workspace policy", checked: false, disabled: true },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    rows: [
      { id: "failures", label: "Failure alerts", description: "Pipeline and deploy failures", checked: true },
      { id: "region", label: "Primary region", value: "EU-WEST-1" },
    ],
  },
]

function SettingsView({
  title = "Settings",
  description = "Changes apply immediately.",
  sections = DEFAULT_SECTIONS,
  onRowChange,
  className,
  variant,
  size,
  ...props
}: SettingsViewProps & SettingsViewVariantProps) {
  const [state, setState] = React.useState<SettingsViewSection[]>(sections)

  React.useEffect(() => {
    setState(sections)
  }, [sections])

  const switchRows = state.flatMap((section) => section.rows.filter((row) => row.value === undefined))
  const onCount = switchRows.filter((row) => row.checked).length

  function toggle(sectionId: string, row: SettingsViewRow, checked: boolean) {
    setState((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? { ...section, rows: section.rows.map((r) => (r.id === row.id ? { ...r, checked } : r)) }
          : section,
      ),
    )
    onRowChange?.(sectionId, { ...row, checked }, checked)
  }

  return (
    <div
      data-slot="settings-view"
      data-on-count={onCount}
      className={cn(settingsViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Gear size={18} weight="light" aria-hidden className="mt-0.5 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="truncate text-base font-normal text-foreground">{title}</p>
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{description}</p>
          </div>
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {onCount}/{switchRows.length} ON
        </span>
      </div>

      {state.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No settings sections.</p>
      ) : (
        <div className="s02-list-in flex min-w-0 flex-col gap-4">
          {state.map((section) => (
          <section key={section.id} aria-label={section.title} className="flex min-w-0 flex-col gap-2">
            <div>
              <h3 className="text-sm font-normal text-foreground">{section.title}</h3>
              {section.description ? (
                <p className="mt-0.5 text-xs font-normal text-muted-foreground">{section.description}</p>
              ) : null}
            </div>
            <div className="flex flex-col overflow-hidden rounded-lg border border-border/35 bg-muted/30">
              {section.rows.map((row, index) => (
                <div
                  key={row.id}
                  className={cn(
                    "flex min-h-11 min-w-0 items-center justify-between gap-3 px-3 py-2.5 transition-[background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    !row.disabled && "hover:bg-accent/60 focus-within:bg-accent/60",
                    index > 0 && "border-t border-border/35",
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-normal text-foreground">{row.label}</p>
                    {row.description ? (
                      <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{row.description}</p>
                    ) : null}
                  </div>
                  {row.value !== undefined ? (
                    <Badge variant="outline" className="h-5 shrink-0 rounded-md px-1.5 py-0">
                      <span className="font-dotmatrix text-[0.65rem] leading-none tabular-nums">{row.value}</span>
                    </Badge>
                  ) : (
                    <Switch
                      aria-label={row.label}
                      checked={row.checked ?? false}
                      disabled={row.disabled}
                      size={size === "sm" ? "sm" : "default"}
                      onCheckedChange={(checked) => toggle(section.id, row, checked)}
                      className="shrink-0"
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
          ))}
        </div>
      )}
    </div>
  )
}

export { SettingsView }
