import * as React from "react"

import { EmailInput } from "@kumi/ui/email-input"

export default function EmailInputDemo() {
  const [value, setValue] = React.useState("ada@example.com")
  const domain = value.includes("@") ? value.split("@")[1] ?? "" : ""
  return (
    <div className="grid w-full max-w-sm gap-6">
      <EmailInput
        label="Email"
        required
        hint="We only use this for sign-in and receipts."
        value={value}
        onValueChange={setValue}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        DOMAIN {domain || "—"} · {value.length} CHARS
      </p>
      <EmailInput label="Billing email" defaultValue="ada@old.example.com" error="This address is already in use." />
      <EmailInput label="Recovery email" defaultValue="ada@recovery.example.com" disabled />
    </div>
  )
}
