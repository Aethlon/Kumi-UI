import * as React from "react"
import { Eye, EyeSlash } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { Progress, ProgressLabel } from "../progress/progress"
import { secretInputControlVariants, secretInputVariants, type SecretInputVariantProps } from "./secret-input.variants"
import type { SecretInputProps, SecretStrength } from "./secret-input.types"

const strengthLabels = ["Empty", "Weak", "Fair", "Good", "Strong"] as const

const indicatorClasses = [
  "[&_[data-slot=progress-indicator]]:bg-muted",
  "[&_[data-slot=progress-indicator]]:bg-destructive",
  "[&_[data-slot=progress-indicator]]:bg-rx-amber",
  "[&_[data-slot=progress-indicator]]:bg-rx-sky",
  "[&_[data-slot=progress-indicator]]:bg-rx-emerald",
] as const

function scoreSecret(value: string): SecretStrength {
  if (!value) return 0
  let score = 0
  if (value.length >= 8) score += 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1
  if (/\d/.test(value)) score += 1
  if (/[^A-Za-z0-9]/.test(value)) score += 1
  if (score === 0) score = 1
  return score as SecretStrength
}

function SecretInput({
  className,
  controlClassName,
  inputClassName,
  label,
  hint,
  error,
  showStrength = true,
  toggleLabel,
  onStrengthChange,
  size = "default",
  id: idProp,
  value: valueProp,
  defaultValue,
  onChange,
  autoComplete = "new-password",
  required,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...props
}: SecretInputProps & SecretInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined

  const [internalValue, setInternalValue] = React.useState(() => String(defaultValue ?? ""))
  const [visible, setVisible] = React.useState(false)
  const value = valueProp === undefined ? internalValue : String(valueProp)
  const score = scoreSecret(value)
  const strengthLabel = strengthLabels[score] ?? "Empty"

  const lastScoreRef = React.useRef<SecretStrength | -1>(-1)
  React.useEffect(() => {
    if (lastScoreRef.current !== score) {
      lastScoreRef.current = score
      onStrengthChange?.(score, strengthLabel)
    }
  }, [score, strengthLabel, onStrengthChange])

  const toggleName = toggleLabel ?? (visible ? "Hide secret" : "Show secret")

  return (
    <div data-slot="secret-input" className={cn(secretInputVariants({ size }), className)}>
      {label ? (
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        className={cn(secretInputControlVariants({ size }), error ? "border-destructive/60" : null, controlClassName)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button")) return
          const input = event.currentTarget.querySelector("input")
          if (input && event.target !== input) input.focus()
        }}
      >
        <Input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalidProp}
          className={cn(
            "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
            inputClassName
          )}
          onChange={(event) => {
            if (valueProp === undefined) setInternalValue(event.target.value)
            onChange?.(event)
          }}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="mr-1 shrink-0 text-muted-foreground hover:text-foreground"
          aria-label={toggleName}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeSlash size={16} weight="light" /> : <Eye size={16} weight="light" />}
        </Button>
      </div>
      {showStrength ? (
        <Progress
          value={score * 25}
          aria-label={"Secret strength: " + strengthLabel}
          className={cn("mt-1 gap-0", indicatorClasses[score])}
        >
          <ProgressLabel className="font-dotmatrix text-xs text-muted-foreground">
            {"Strength · " + strengthLabel}
          </ProgressLabel>
        </Progress>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-normal text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs font-normal text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export { SecretInput }
