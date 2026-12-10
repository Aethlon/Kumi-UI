import * as React from "react"

import { VariableInput } from "@kumi/ui/variable-input"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const FRAMES = [
  "Hello {{user_name}}, your report for {{city}} is ready.",
  "Hi {{user_name}} — the {{city}} numbers are in, sending the {{date}} digest.",
  "Hello {{user_name}}, one quick note about {{city}}.",
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the template advances every 2.6s so chips insert and
   remove themselves, pauses on hover/focus, and hands over for good on the
   first pointer/key press or edit. Reduced motion pins the first frame. */
export default function VariableInputDemo() {
  const [value, setValue] = React.useState(FRAMES[0])
  const [disabled, setDisabled] = React.useState(false)
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const tokens = [...new Set([...value.matchAll(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g)].map((m) => m[1]))]

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setFrame((current) => current + 1), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  React.useEffect(() => {
    if (!handedOver) setValue(FRAMES[frame % FRAMES.length])
  }, [frame, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="grid w-full max-w-lg gap-3"
    >
      <VariableInput
        label="Message template"
        value={value}
        onValueChange={(next) => {
          setHandedOver(true)
          setValue(next)
        }}
        disabled={disabled}
        variables={[
          { name: "user_name", label: "user_name", description: "Recipient name" },
          { name: "city", description: "Recipient city" },
          { name: "date", description: "Send date" },
        ]}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setValue("")}>
          Clear text
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Tokens
          <Badge variant="secondary" className="font-dotmatrix">
            {tokens.length}
          </Badge>
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-words text-muted-foreground">
        {value || "— empty —"}
      </p>
    </div>
  )
}
