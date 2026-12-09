import * as React from "react"
import { Check } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

function OtpInput({
  length = 6,
  onComplete,
  error = false,
  className,
}: {
  length?: number
  onComplete?: (code: string) => void
  error?: boolean
  className?: string
}) {
  const [digits, setDigits] = React.useState<string[]>(Array.from({ length }, () => ""))
  const [focusedIndex, setFocusedIndex] = React.useState(0)
  const [verified, setVerified] = React.useState(false)
  const refs = React.useRef<(HTMLInputElement | null)[]>([])

  function updateSlot(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "")
    if (!clean) {
      setDigits((prev) => prev.map((d, i) => (i === index ? "" : d)))
      setVerified(false)
      return
    }
    setDigits((prev) => {
      const next = [...prev]
      for (let i = 0; i < clean.length && index + i < length; i += 1) {
        next[index + i] = clean[i]
      }
      const joined = next.join("")
      if (joined.length === length) {
        setVerified(true)
        onComplete?.(joined)
      }
      return next
    })
    const target = Math.min(length - 1, index + clean.length)
    refs.current[target]?.focus()
    setFocusedIndex(target)
  }

  return (
    <div data-slot="otp-input" className={cn("flex flex-col items-start gap-2.5", className)}>
      <div
        role="group"
        aria-label="Verification code"
        className="flex items-center gap-1.5 sm:gap-2"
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
              "size-10 sm:size-11 rounded-lg bg-muted/50 text-center font-dotmatrix text-sm text-foreground transition-all duration-200 outline-none",
              focusedIndex === index &&
                "bg-card shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent),0_0_0_4px_color-mix(in_srgb,var(--foreground)_8%,transparent)]",
              error && "ring-2 ring-foreground/45",
            )}
          />
        ))}
      </div>
      <div className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        {verified ? (
          <span className="s02-pop-in inline-flex items-center gap-1.5 text-foreground">
            <Check size={13} weight="light" aria-hidden />
            Code verified
          </span>
        ) : error ? (
          <span className="text-foreground">Code mismatch — check and retry</span>
        ) : (
          <span>Enter {length}-digit code or paste</span>
        )}
      </div>
    </div>
  )
}

export { OtpInput }
