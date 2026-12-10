import * as React from "react"

import { SlugInput } from "@kumi/ui/slug-input"

export default function SlugInputDemo() {
  const [title, setTitle] = React.useState("Shipping the New Docs!")
  const [slug, setSlug] = React.useState("")
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <label htmlFor="demo-title" className="text-sm font-normal text-foreground">Post title</label>
        <input id="demo-title" value={title} onChange={(e) => setTitle(e.target.value)} className="min-h-9 w-full rounded-lg bg-muted/45 px-3 py-1.5 text-sm font-normal outline-none" />
      </div>
      <SlugInput label="Page slug" source={title} prefix="/blog/" hint="Auto-filled from the title until you edit it." value={slug === "" ? undefined : slug} onValueChange={setSlug} />
      <p className="font-dotmatrix text-xs text-muted-foreground">/blog/{slug || "—"}</p>
      <SlugInput label="Locked slug" defaultValue="getting-started" disabled />
    </div>
  )
}
