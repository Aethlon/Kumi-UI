import * as React from "react"

import { UrlInput } from "@kumi/ui/url-input"

export default function UrlInputDemo() {
  const [value, setValue] = React.useState("https://example.com/docs")
  const host = (() => {
    try { return new URL(value).hostname } catch { return "—" }
  })()
  return (
    <div className="grid w-full max-w-sm gap-6">
      <UrlInput
        label="Website"
        hint="Include the protocol — https:// works best."
        value={value}
        onValueChange={setValue}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">HOST {host} · {value.length} CHARS</p>
      <UrlInput label="Callback URL" defaultValue="example.com/callback" error="Enter a full URL starting with https://" />
      <UrlInput label="Legacy URL" defaultValue="http://old.example.com" disabled />
    </div>
  )
}
