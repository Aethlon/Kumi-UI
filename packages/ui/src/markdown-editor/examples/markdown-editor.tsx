import * as React from "react"

import { MarkdownEditor } from "@kumi/ui/markdown-editor"

const STEPS = [
  "# Release notes\n\nShip the **summary** first, then the details.",
  "# Release notes\n\nShip the **summary** first, then the details.\n\n- Add the migration note",
  "## Release notes\n\nShip the **summary** first, then the details.\n\n- Add the migration note",
]

export default function MarkdownEditorDemo() {
  const [, setStep] = React.useState(0)
  const [text, setText] = React.useState(STEPS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setText(STEPS[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MarkdownEditor
        label="Release notes"
        value={text}
        onValueChange={(next) => {
          setHanded(true)
          setText(next)
        }}
      />
    </div>
  )
}
