import * as React from "react"

import { ComposerBar } from "@kumi/ui/composer-bar"
import { ComposerActions } from "@kumi/ui/composer-actions"
import { ComposerField } from "@kumi/ui/composer-field"
import { ComposerFooterBar } from "@kumi/ui/composer-footer-bar"

const PHRASES = ["Write inside the bar shell", "Attach the brief, then send", "Footer tracks the draft"]

export default function ComposerBarDemo() {
  const [value, setValue] = React.useState(PHRASES[0])
  const [sent, setSent] = React.useState<string[]>([])
  const [attached, setAttached] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current += 1
      setValue(PHRASES[stepRef.current % PHRASES.length])
      setAttached(stepRef.current % 2 === 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  function submit(text: string) {
    setHanded(true)
    setSent((current) => [...current.slice(-2), text])
    setValue("")
  }

  return (
    <div
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <ComposerBar
        attachments={
          attached ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
              brief.md
            </span>
          ) : undefined
        }
        leadingActions={
          <ComposerActions
            canSend={value.trim().length > 0}
            onAttach={() => {
              setHanded(true)
              setAttached((current) => !current)
            }}
            onSubmit={() => submit(value)}
          />
        }
        footer={<ComposerFooterBar counter={value.length > 0 ? `${value.length} chars` : undefined} />}
      >
        <ComposerField
          value={value}
          onValueChange={(next) => {
            setHanded(true)
            setValue(next)
          }}
          onSubmit={submit}
          label="Draft message"
          placeholder="Write inside the bar shell…"
        />
      </ComposerBar>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {attached ? "attached · " : "no attachment · "}
        {sent.length === 0
          ? "nothing sent yet"
          : "sent: " + sent[sent.length - 1]}
      </p>
    </div>
  )
}
