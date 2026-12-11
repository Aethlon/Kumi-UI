import * as React from "react"

import { CheckIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function normalizeDigits(raw: string, length: number): string[] {
  const clean = raw.replace(/\D/g, "")
  return Array.from({ length }, (_, index) => clean[index] ?? "")
}

function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  error = false,
  className,
}: {
  length?: number
  /** Controlled digit string. Pair with `onChange`; uncontrolled when omitted. */
  value?: string
  onChange?: (code: string) => void
  onComplete?: (code: string) => void
  error?: boolean
  className?: string
}) {
  const [internalDigits, setInternalDigits] = React.useState<string[]>(() =>
    Array.from({ length }, () => ""),
  )
  const [focusedIndex, setFocusedIndex] = React.useState(0)
  const refs = React.useRef<(HTMLInputElement | null)[]>([])

  const digits = value !== undefined ? normalizeDigits(value, length) : internalDigits
  const joined = digits.join("")
  const verified = joined.length === length && digits.every(Boolean)

  function commit(next: string[]) {
    if (value === undefined) setInternalDigits(next)
    const nextCode = next.join("")
    onChange?.(nextCode)
    if (nextCode.length === length && next.every(Boolean)) onComplete?.(nextCode)
  }

  function updateSlot(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "")
    if (!clean) {
      commit(digits.map((digit, i) => (i === index ? "" : digit)))
      return
    }
    const next = [...digits]
    for (let i = 0; i < clean.length && index + i < length; i += 1) {
      next[index + i] = clean[i] as string
    }
    commit(next)
    const target = Math.min(length - 1, index + clean.length)
    refs.current[target]?.focus()
    setFocusedIndex(target)
  }

  return (
    <div
      data-slot="otp-input"
      data-complete={verified || undefined}
      data-filled-count={joined.length}
      className={cn("flex flex-col items-start gap-2.5", className)}
    >
      <div
        role="group"
        aria-label="Verification code"
        className="flex flex-wrap items-center gap-1.5 sm:gap-2"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              refs.current[index] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            data-filled={digit ? true : undefined}
            aria-label={`Digit ${index + 1}`}
            aria-invalid={error || undefined}
            onFocus={() => setFocusedIndex(index)}
            onChange={(e) => updateSlot(index, e.target.value)}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text")
              if (/\d+/.test(text)) {
                e.preventDefault()
                updateSlot(index, text)
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[index] && index > 0) {
                refs.current[index - 1]?.focus()
              } else if (e.key === "ArrowLeft" && index > 0) {
                refs.current[index - 1]?.focus()
              } else if (e.key === "ArrowRight" && index < length - 1) {
                refs.current[index + 1]?.focus()
              }
            }}
            className={cn(
              "size-11 touch-manipulation rounded-lg border border-transparent bg-muted/50 text-center font-dotmatrix text-sm text-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
              focusedIndex === index &&
                "bg-card shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent),0_0_0_4px_color-mix(in_srgb,var(--foreground)_8%,transparent)]",
              digit && "border-brand/50",
              verified && "border-rx-emerald/60",
              error && "border-destructive/60 ring-2 ring-destructive/40",
            )}
          />
        ))}
      </div>
      <div aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        {verified ? (
          <span className="s02-pop-in inline-flex items-center gap-1.5 text-foreground">
            <CheckIcon className="text-rx-emerald" aria-hidden="true" />
            Code verified
          </span>
        ) : error ? (
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <TriangleAlertIcon className="text-destructive" aria-hidden="true" />
            Code mismatch — check and retry
          </span>
        ) : (
          <span>Enter {length}-digit code or paste</span>
        )}
      </div>
    </div>
  )
}

export { OtpInput }
