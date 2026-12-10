import * as React from "react"

import { LanguageSelect } from "@kumi/ui/language-select"

export default function LanguageSelectExample() {
  const [value, setValue] = React.useState<string | null>("hi")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <LanguageSelect
        label="Interface language"
        value={value}
        onValueChange={setValue}
      />
      <LanguageSelect
        label="Secondary language"
        placeholder="Pick one"
        value={second}
        onValueChange={setSecond}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {(value ?? "NONE").toUpperCase()} · SECOND / {(second ?? "NONE").toUpperCase()}
      </p>
    </div>
  )
}
