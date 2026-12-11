import * as React from "react"

import { LanguageSelect } from "@kumi/ui/language-select"

const LANGUAGES = ["en", "es", "ja", "hi"]

export default function LanguageSelectExample() {
  const [, setStep] = React.useState(0)
  const [value, setValue] = React.useState<string | null>(LANGUAGES[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % LANGUAGES.length
        setValue(LANGUAGES[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid w-full max-w-sm gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <LanguageSelect
        label="Interface language"
        value={value}
        onValueChange={(next) => {
          setHanded(true)
          setValue(next)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {(value ?? "NONE").toUpperCase()} selected
      </p>
    </div>
  )
}
