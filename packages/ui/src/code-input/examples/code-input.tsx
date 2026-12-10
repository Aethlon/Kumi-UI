import * as React from "react"

import { CodeInput } from "@kumi/ui/code-input"

export default function CodeInputDemo() {
  const [code, setCode] = React.useState("KUMI-2026-PRO")
  return (
    <div className="grid w-full max-w-sm gap-6">
      <CodeInput label="Promo code" required hint="Tap copy to reuse this code." value={code} onValueChange={setCode} pattern="^[A-Z0-9-]+$" patternError="Use uppercase letters, digits and hyphens." />
      <p className="font-dotmatrix text-xs text-muted-foreground">{code.length} CHARS · {code || "EMPTY"}</p>
      <CodeInput label="Coupon" defaultValue="save10" pattern="^[A-Z0-9-]+$" error="Use uppercase letters, digits and hyphens." />
      <CodeInput label="Locked code" defaultValue="KUMI-LOCKED" disabled />
    </div>
  )
}
