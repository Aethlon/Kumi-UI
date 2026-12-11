import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { verificationInputBoxVariants, verificationInputVariants, type VerificationInputVariantProps } from "./verification-input.variants"
import type { VerificationInputProps, VerificationStatus } from "./verification-input.types"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function VerificationInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  name,
  value: valueProp,
  defaultValue = "",
  onChange,
  onComplete,
  length = 6,
  groupSize = 3,
  placeholder = "•",
  status: statusProp,
  onStatusChange,
  onVerify,
  autoVerify = true,
  onResend,
  verifyLabel = "Verify",
  resendLabel = "Resend code",
  successMessage = "Code verified",
  errorMessage = "Incorrect code. Try again.",
  verifyingMessage = "Verifying code…",
  showVerifyButton,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  required,
  size = "default",
  id: idProp,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedByProp,
  ...props
}: VerificationInputProps & VerificationInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const labelId = id + "-label"
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined
  const safeLength = Math.max(1, Math.floor(length) || 1)

  const isAllowed = React.useCallback((char: string) => /[A-Za-z0-9]/.test(char), [])
  const filterChars = React.useCallback((raw: string) => [...raw].filter(isAllowed).slice(0, safeLength), [isAllowed, safeLength])

  const [internalValue, setInternalValue] = React.useState(() => filterChars(String(defaultValue)).join(""))
  const joined = filterChars(valueProp === undefined ? internalValue : String(valueProp)).join("")
  const chars = Array.from({ length: safeLength }, (_, index) => joined[index] ?? "")
  const refs = React.useRef<Array<HTMLInputElement | null>>([])
  const complete = chars.every(Boolean)

  const [internalStatus, setInternalStatus] = React.useState<VerificationStatus>(statusProp ?? "idle")
  const status = statusProp ?? internalStatus
  const lastAttemptRef = React.useRef("")

  const applyStatus = (next: VerificationStatus, code: string) => {
    if (statusProp === undefined) setInternalStatus(next)
    onStatusChange?.(next, code)
  }

  const runVerify = async (code: string) => {
    if (!onVerify) return
    applyStatus("verifying", code)
    try {
      const ok = await onVerify(code)
      applyStatus(ok ? "success" : "error", code)
    } catch {
      applyStatus("error", code)
    }
  }

  React.useEffect(() => {
    if (autoFocus) refs.current[0]?.focus()
  }, [autoFocus])

  React.useEffect(() => {
    if (!complete || !autoVerify || !onVerify || statusProp !== undefined) return
    if (lastAttemptRef.current === joined) return
    lastAttemptRef.current = joined
    void runVerify(joined)
    // runVerify reads the latest props through its closure; joined/complete gate re-runs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complete, joined])

  const focusBox = (index: number) => {
    const target = Math.min(Math.max(index, 0), safeLength - 1)
    refs.current[target]?.focus()
    refs.current[target]?.select()
  }

  const commit = (nextChars: string[]) => {
    const next = nextChars.join("")
    if (valueProp === undefined) setInternalValue(next)
    onChange?.(next)
    if (next !== joined && statusProp === undefined && internalStatus !== "idle" && internalStatus !== "verifying") {
      setInternalStatus("idle")
      lastAttemptRef.current = ""
    }
    if (nextChars.length === safeLength && nextChars.every(Boolean)) onComplete?.(next)
  }

  const distribute = (start: number, text: string) => {
    const valid = [...text].filter(isAllowed)
    if (valid.length === 0) return
    const next = [...chars]
    valid.slice(0, safeLength - start).forEach((char, offset) => {
      next[start + offset] = char
    })
    commit(next)
    focusBox(start + valid.length)
  }

  const handleChange = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled || readOnly) return
    const raw = event.target.value
    if (raw.length > 1) {
      distribute(index, raw)
      return
    }
    const next = [...chars]
    next[index] = raw && isAllowed(raw) ? raw : ""
    commit(next)
    if (next[index]) focusBox(index + 1)
  }

  const handleKeyDown = (index: number) => (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      focusBox(index - 1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      focusBox(index + 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      focusBox(0)
    } else if (event.key === "End") {
      event.preventDefault()
      focusBox(safeLength - 1)
    } else if (event.key === "Backspace") {
      event.preventDefault()
      if (chars[index]) {
        const next = [...chars]
        next[index] = ""
        commit(next)
      } else if (index > 0) {
        const next = [...chars]
        next[index - 1] = ""
        commit(next)
        focusBox(index - 1)
      }
    } else if (event.key === "Delete") {
      event.preventDefault()
      const next = [...chars]
      next[index] = ""
      commit(next)
    }
  }

  const handlePaste = (index: number) => (event: React.ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData?.getData("text") ?? ""
    if (!text) return
    event.preventDefault()
    distribute(index, text)
  }

  const groupLabel = label ?? ariaLabel ?? "Verification code"
  const statusMessage =
    status === "verifying" ? verifyingMessage : status === "success" ? successMessage : status === "error" ? errorMessage : ""

  // One error shake (≤4px, ~200ms) when verification enters the error state.
  // Never loops; skipped under reduced motion (rose tone + message carry it).
  const [shakeX, setShakeX] = React.useState(0)
  const [shaking, setShaking] = React.useState(false)
  const prevStatus = React.useRef<VerificationStatus | undefined>(undefined)
  React.useEffect(() => {
    const enteredError = status === "error" && prevStatus.current !== "error"
    prevStatus.current = status
    if (!enteredError || prefersReducedMotion()) return
    setShaking(true)
    const timers: number[] = []
    const steps: Array<[number, number]> = [
      [-4, 0],
      [3, 50],
      [-2, 100],
      [1, 150],
      [0, 200],
    ]
    for (const [offset, at] of steps) {
      timers.push(
        window.setTimeout(() => {
          setShakeX(offset)
          if (offset === 0) setShaking(false)
        }, at),
      )
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [status])

  return (
    <div
      data-slot="verification-input"
      data-status={status}
      data-shaking={shaking || undefined}
      style={{ transform: shakeX !== 0 ? `translateX(${shakeX}px)` : undefined }}
      className={cn(
        verificationInputVariants({ size }),
        "transition-transform duration-50 ease-linear motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {label ? (
        <Label id={labelId} htmlFor={id + "-1"}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        role="group"
        aria-label={label ? undefined : groupLabel}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        className="flex flex-wrap items-center gap-2"
      >
        {chars.map((char, index) => (
          <React.Fragment key={index}>
            <Input
              ref={(element) => {
                refs.current[index] = element
              }}
              id={id + "-" + (index + 1)}
              data-slot="verification-input-box"
              data-filled={char ? true : undefined}
              value={char}
              inputMode="text"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={placeholder}
              disabled={disabled || status === "verifying"}
              readOnly={readOnly}
              required={required}
              aria-label={groupLabel + " character " + (index + 1) + " of " + safeLength}
              aria-invalid={error || status === "error" ? true : undefined}
              className={cn(
                verificationInputBoxVariants({ size }),
                char ? "bg-card" : null,
                status === "error" ? "border-destructive/60 text-destructive" : null,
                status === "success" ? "border-rx-emerald/60 text-rx-emerald" : null,
                inputClassName
              )}
              onChange={handleChange(index)}
              onKeyDown={handleKeyDown(index)}
              onPaste={handlePaste(index)}
            />
            {groupSize > 0 && (index + 1) % groupSize === 0 && index < safeLength - 1 ? (
              <span aria-hidden className="font-dotmatrix text-sm text-muted-foreground select-none">
                -
              </span>
            ) : null}
          </React.Fragment>
        ))}
        {name ? <input type="hidden" name={name} value={joined} readOnly /> : null}
      </div>
      <p
        data-slot="verification-input-status"
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-5 text-xs font-normal",
          status === "error" ? "text-destructive" : null,
          status === "success" ? "text-rx-emerald" : null,
          status === "verifying" ? "text-muted-foreground" : null
        )}
      >
        <span key={status} className="s02-pop-in inline-block motion-reduce:animate-none">
          {statusMessage}
        </span>
      </p>
      {onVerify && showVerifyButton !== false || onResend ? (
        <div className="flex flex-wrap items-center gap-2">
          {onVerify && showVerifyButton !== false ? (
            <Button
              type="button"
              size="sm"
              className="min-h-11 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-8"
              disabled={!complete || status === "verifying" || disabled}
              aria-busy={status === "verifying" || undefined}
              onClick={() => {
                lastAttemptRef.current = joined
                void runVerify(joined)
              }}
            >
              {verifyLabel}
            </Button>
          ) : null}
          {onResend ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-11 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-8"
              disabled={disabled}
              onClick={onResend}
            >
              {resendLabel}
            </Button>
          ) : null}
        </div>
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

export { VerificationInput }
