import * as React from "react"

import { ComposerField } from "@kumi/ui/composer-field"

export default function ComposerFieldDemo() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])

  function submit(text: string) {
    setSent((current) => [...current.slice(-2), text])
    setValue("")
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="rounded-lg border border-border/35 bg-card p-1.5">
        <ComposerField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          label="Draft message"
          placeholder="Type, then press Enter…"
          maxLength={280}
        />
      </div>
      <div className="flex flex-col gap-1 px-1">
        <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {value.trim() ? value.length + " chars typed" : "empty · send is a no-op"}
        </p>
        {sent.map((text, index) => (
          <p key={index} className="text-sm font-normal text-foreground">
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}
