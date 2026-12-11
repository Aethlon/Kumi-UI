import * as React from "react"
import { CheckIcon as Check, EyeIcon as Eye, EyeSlashIcon as EyeSlash } from "@kumi/icons"

import { Button } from "../button/button"
import { Field } from "../field/field"
import { Input } from "../input/input"
import { NativeSelect } from "../native-select/native-select"
import { Switch } from "../switch/switch"
import { cn } from "@kumi/utils"

interface IntegrationSettingsIntegration {
  name: string
  apiKey?: string
  siteUrl?: string
  timezone?: string
  enabled?: boolean
  /** site address already verified (top-level `validated` prop wins when set) */
  validated?: boolean
  icon?: React.ReactNode
}

interface IntegrationSettingsValues {
  name: string
  apiKey: string
  siteUrl: string
  timezone: string
  enabled: boolean
}

const DEFAULT_TIMEZONES = [
  "UTC",
  "Europe/London",
  "Europe/Berlin",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Asia/Tokyo",
  "Australia/Sydney",
]

function initialsFor(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("")
}

function maskApiKey(key: string): string {
  if (!key) return ""
  const visible = key.length > 4 ? key.slice(-4) : ""
  const dots = "•".repeat(Math.min(12, Math.max(4, key.length - visible.length)))
  return `${dots}${visible}`
}

function isSiteAddress(value: string): boolean {
  return /^(https?:\/\/)?[^\s]+\.[^\s]+$/.test(value.trim())
}

function IntegrationSettings({
  integration,
  timezones,
  validated,
  onSave,
  className,
}: {
  integration: IntegrationSettingsIntegration
  timezones?: string[]
  /** site address validation state; falls back to integration.validated, then shape */
  validated?: boolean
  onSave?: (values: IntegrationSettingsValues) => void
  className?: string
}) {
  const initialValues = React.useCallback(
    (): IntegrationSettingsValues => ({
      name: integration.name,
      apiKey: integration.apiKey ?? "",
      siteUrl: integration.siteUrl ?? "",
      timezone: integration.timezone ?? "UTC",
      enabled: integration.enabled ?? true,
    }),
    [integration.apiKey, integration.enabled, integration.name, integration.siteUrl, integration.timezone],
  )

  const [values, setValues] = React.useState<IntegrationSettingsValues>(initialValues)
  const [baseline, setBaseline] = React.useState<IntegrationSettingsValues>(initialValues)
  const [showKey, setShowKey] = React.useState(false)
  const [saved, setSaved] = React.useState(false)
  const saveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const initialRef = React.useRef(initialValues())
  React.useEffect(() => {
    const next = initialValues()
    const prev = initialRef.current
    if (
      next.name !== prev.name ||
      next.apiKey !== prev.apiKey ||
      next.siteUrl !== prev.siteUrl ||
      next.timezone !== prev.timezone ||
      next.enabled !== prev.enabled
    ) {
      initialRef.current = next
      setValues(next)
      setBaseline(next)
      setSaved(false)
    }
  }, [initialValues])

  React.useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [])

  const dirty = React.useMemo(
    () =>
      values.apiKey !== baseline.apiKey ||
      values.siteUrl !== baseline.siteUrl ||
      values.timezone !== baseline.timezone ||
      values.enabled !== baseline.enabled,
    [baseline, values],
  )

  const timezoneOptions = React.useMemo(() => {
    const list = timezones && timezones.length > 0 ? timezones : DEFAULT_TIMEZONES
    return list.includes(values.timezone) ? list : [...list, values.timezone]
  }, [timezones, values.timezone])

  const explicitValidated = validated ?? integration.validated
  const siteLooksValid = isSiteAddress(values.siteUrl)
  const siteValid =
    explicitValidated === true ||
    (explicitValidated === undefined && siteLooksValid)
  const siteInvalid =
    explicitValidated === false ||
    (explicitValidated === undefined &&
      values.siteUrl.trim().length > 0 &&
      !siteLooksValid)

  function handleSave(event: React.FormEvent) {
    event.preventDefault()
    if (!dirty) return
    const next: IntegrationSettingsValues = { ...values, name: integration.name }
    setBaseline(next)
    onSave?.(next)
    setSaved(true)
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => setSaved(false), 2200)
  }

  const maskedKey = maskApiKey(values.apiKey)

  return (
    <form
      data-slot="integration-settings"
      onSubmit={handleSave}
      className={cn(
        "flex w-full max-w-lg min-w-0 flex-col gap-4 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-5"
        >
          {integration.icon ?? (
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {initialsFor(integration.name)}
            </span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">
            {integration.name}
          </p>
          <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                values.enabled ? "bg-brand" : "bg-muted-foreground/50",
              )}
            />
            {values.enabled ? "Connected" : "Disabled"}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/40 p-3 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-within:bg-muted/60 motion-reduce:transition-none">
        <div className="min-w-0">
          <p className="text-sm font-normal text-foreground">Enabled</p>
          <p className="text-xs font-normal text-muted-foreground">
            Allow Kumi to use this connection.
          </p>
        </div>
        <Switch
          aria-label="Enabled"
          checked={values.enabled}
          onCheckedChange={(checked) =>
            setValues((prev) => ({ ...prev, enabled: checked }))
          }
        />
      </div>

      <div className="grid gap-2">
        <label
          htmlFor="integration-api-key"
          className="flex items-center gap-2 text-xs font-mono leading-none tracking-widest text-muted-foreground uppercase select-none"
        >
          API key
        </label>
        <div className="flex items-center gap-2">
          <Input
            id="integration-api-key"
            type={showKey ? "text" : "password"}
            value={values.apiKey}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, apiKey: event.target.value }))
            }
            placeholder="sk_live_…"
            autoComplete="off"
            className="font-dotmatrix flex-1"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowKey((visible) => !visible)}
            aria-label={showKey ? "Hide API key" : "Show API key"}
            aria-pressed={showKey}
            className="size-11 shrink-0 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:size-9 motion-reduce:transition-none"
          >
            {showKey ? (
              <EyeSlash size={16} weight="light" />
            ) : (
              <Eye size={16} weight="light" />
            )}
          </Button>
        </div>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {values.apiKey ? maskedKey : "No key stored"}
        </p>
      </div>

      <Field
        label="Site address"
        error={siteInvalid ? "Enter a valid site address." : undefined}
        hint={
          siteInvalid
            ? undefined
            : siteValid
              ? "Verified — reachable at this address."
              : "Public address this integration can reach."
        }
      >
        <Input
          value={values.siteUrl}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, siteUrl: event.target.value }))
          }
          placeholder="https://hooks.example.com"
          inputMode="url"
          autoComplete="off"
        />
      </Field>

      <Field label="Time zone">
        <NativeSelect
          value={values.timezone}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, timezone: event.target.value }))
          }
          className="w-full"
          aria-label="Time zone"
        >
          {timezoneOptions.map((zone) => (
            <option key={zone} value={zone}>
              {zone}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <div className="sticky bottom-0 -mx-4 -mb-4 mt-1 flex items-center justify-between gap-3 rounded-b-2xl bg-muted/40 px-4 py-3">
        <p
          role="status"
          aria-live="polite"
          className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
        >
          {saved ? (
            <span key="saved" className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none">
              <Check size={14} weight="light" className="text-brand" aria-hidden />
              Saved
            </span>
          ) : dirty ? (
            <span key="dirty" className="s02-pop-in inline-block motion-reduce:animate-none">
              Unsaved changes
            </span>
          ) : (
            <span key="clean" className="inline-block">
              All changes saved
            </span>
          )}
        </p>
        <Button
          type="submit"
          disabled={!dirty || saved}
          className="min-h-11 shrink-0 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
        >
          {saved ? (
            <span key="saved" className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none">
              <Check size={14} weight="light" aria-hidden />
              Saved
            </span>
          ) : (
            "Save"
          )}
        </Button>
      </div>
    </form>
  )
}

export { IntegrationSettings }
export type {
  IntegrationSettingsIntegration,
  IntegrationSettingsValues,
}
