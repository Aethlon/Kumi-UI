import * as React from "react"

import { Button } from "@kumi/ui/button"
import { VerificationInput, type VerificationStatus } from "@kumi/ui/verification-input"

const SAMPLE_CODE = "482916"

function VerificationInputExample() {
  const [code, setCode] = React.useState("")
  const [status, setStatus] = React.useState<VerificationStatus>("idle")
  const [attempts, setAttempts] = React.useState(0)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <VerificationInput
        label="Verification code"
        hint="Sample code is 482916 — paste it or fill it below"
        value={code}
        status={status}
        onChange={setCode}
        onStatusChange={(next) => setStatus(next)}
        onVerify={async (value) => {
          setAttempts((count) => count + 1)
          return value === SAMPLE_CODE
        }}
        onResend={() => {
          setCode("")
          setStatus("idle")
        }}
        autoFocus
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => {
            setStatus("idle")
            setCode(SAMPLE_CODE)
          }}
        >
          Fill correct code
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setStatus("idle")
            setCode("111111")
          }}
        >
          Fill wrong code
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"status=" + status + " · attempts=" + attempts}
      </p>
    </div>
  )
}

export { VerificationInputExample }
export default VerificationInputExample
