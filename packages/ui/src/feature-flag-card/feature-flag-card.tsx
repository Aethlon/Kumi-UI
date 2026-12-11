import * as React from "react"
import { FlagIcon as Flag } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Switch } from "../switch/switch"
import { featureFlagCardVariants, type FeatureFlagCardVariantProps } from "./feature-flag-card.variants"
import type { FeatureFlagCardProps, FeatureFlagEnvironment } from "./feature-flag-card.types"

const DEFAULT_ENVIRONMENTS: FeatureFlagEnvironment[] = [
  { env: "production", enabled: true, rollout: 100 },
  { env: "staging", enabled: true, rollout: 100 },
  { env: "development", enabled: false },
]

function FeatureFlagCard({
  name = "New checkout flow",
  flagKey = "flags/checkout.v2",
  description = "Two-step payment for returning users.",
  environments = DEFAULT_ENVIRONMENTS,
  enabled,
  defaultEnabled = true,
  onEnabledChange,
  onEnvironmentChange,
  className,
  variant,
  size,
  ...props
}: FeatureFlagCardProps & FeatureFlagCardVariantProps) {
  const [internalEnabled, setInternalEnabled] = React.useState(defaultEnabled)
  const [envState, setEnvState] = React.useState<FeatureFlagEnvironment[]>(environments)

  React.useEffect(() => {
    setEnvState(environments)
  }, [environments])

  const isEnabled = enabled ?? internalEnabled
  const onCount = envState.filter((entry) => entry.enabled).length

  function toggleMaster(next: boolean) {
    if (enabled === undefined) setInternalEnabled(next)
    onEnabledChange?.(next)
    if (next) {
      const nextEnvs = envState.map((entry) => ({ ...entry, enabled: true }))
      setEnvState(nextEnvs)
      nextEnvs.forEach((entry) => onEnvironmentChange?.(entry, true))
    }
  }

  function toggleEnv(entry: FeatureFlagEnvironment, next: boolean) {
    setEnvState((prev) => prev.map((item) => (item.env === entry.env ? { ...item, enabled: next } : item)))
    onEnvironmentChange?.({ ...entry, enabled: next }, next)
  }

  return (
    <div
      data-slot="feature-flag-card"
      data-state={isEnabled ? "on" : "off"}
      className={cn(featureFlagCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Flag
            size={18}
            weight="light"
            aria-hidden
            className={cn(
              "mt-0.5 shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isEnabled ? "text-rx-emerald" : "text-muted-foreground",
            )}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{name}</p>
            <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{flagKey}</p>
            {description ? (
              <p className="mt-1 truncate text-xs font-normal text-muted-foreground">{description}</p>
            ) : null}
          </div>
        </div>
        <Switch
          aria-label={name}
          checked={isEnabled}
          size={size === "sm" ? "sm" : "default"}
          onCheckedChange={toggleMaster}
          className="shrink-0"
        />
      </div>

      {envState.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No environments configured.</p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {envState.map((entry) => (
            <div
              key={entry.env}
              className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/30 px-3 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-within:bg-muted/60 motion-reduce:transition-none"
            >
              <div className="flex min-w-0 items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "h-5 shrink-0 rounded-md px-1.5 py-0",
                    entry.enabled ? "text-rx-emerald" : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      entry.enabled ? "bg-rx-emerald" : "bg-muted-foreground/50",
                    )}
                  />
                  <span className="font-dotmatrix text-[0.65rem] leading-none">{entry.env}</span>
                </Badge>
                {entry.rollout !== undefined ? (
                  <span
                    key={entry.enabled ? entry.rollout : 0}
                    className="s02-pop-in inline-block font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums motion-reduce:animate-none"
                  >
                    {entry.enabled ? `${entry.rollout}%` : "0%"}
                  </span>
                ) : null}
              </div>
              <Switch
                aria-label={`${entry.env} for ${name}`}
                checked={entry.enabled}
                disabled={!isEnabled}
                size="sm"
                onCheckedChange={(next) => toggleEnv(entry, next)}
                className="shrink-0"
              />
            </div>
          ))}
        </div>
      )}

      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={`${isEnabled}-${onCount}`} className="s02-pop-in inline-block motion-reduce:animate-none">
          {isEnabled ? "ACTIVE" : "DISABLED"} / {onCount}/{envState.length} ENVS ON
        </span>
      </p>
    </div>
  )
}

export { FeatureFlagCard }
