import * as React from "react"

import { VerificationInput, type VerificationStatus } from "@kumi/ui/verification-input"

const SAMPLE_CODE = "482916"
/* Deterministic 2.6s loop (4 × 650ms): partial, the correct code
   (verifies), a wrong code (fails), then the correct code again. */
const CODES = ["4829", SAMPLE_CODE, "111111", SAMPLE_CODE] as const
const STEP_MS = 650

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function VerificationInputExample() {
  const [code, setCode] = React.useState<string>(CODES[0])
  const [status, setStatus] = React.useState<VerificationStatus>("idle")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setCode((current) => {
        const at = CODES.indexOf(current as (typeof CODES)[number])
        return CODES[(at + 1) % CODES.length] ?? CODES[0]
      })
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <VerificationInput
        label="Verification code"
        hint="Sample code is 482916 — paste it or type your own"
        value={code}
        onChange={(next) => {
          setStopped(true)
          setCode(next)
        }}
        onStatusChange={(next) => setStatus(next)}
        onVerify={async (value) => value === SAMPLE_CODE}
        onResend={() => {
          setStopped(true)
          setCode("")
          setStatus("idle")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={status} className="s02-pop-in inline-block motion-reduce:animate-none">
          {"STATUS=" + status.toUpperCase()}
        </span>
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        The right code verifies on its own and the wrong one shakes once; typing hands the demo over to you.
      </p>
    </div>
  )
}

export { VerificationInputExample }
export default VerificationInputExample
