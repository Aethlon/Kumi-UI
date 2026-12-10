import * as React from "react"

import { SecretInput } from "@kumi/ui/secret-input"

function SecretInputExample() {
  const [secret, setSecret] = React.useState("")
  const [strength, setStrength] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <SecretInput
        label="Create passphrase"
        value={secret}
        hint="8+ characters with mixed case, a digit, and a symbol scores best"
        onChange={(event) => setSecret(event.target.value)}
        onStrengthChange={(_score, label) => setStrength(label)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"length=" + secret.length + " · strength=" + (strength || "Empty")}
      </p>
    </div>
  )
}

export { SecretInputExample }
export default SecretInputExample
