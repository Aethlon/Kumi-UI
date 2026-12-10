import * as React from "react"

import { ArgumentInput } from "@kumi/ui/argument-input"

const PRESETS: string[][] = [
  ["report.json", "json", "2"],
  ["report.json", "markdown", "5"],
  ["notes.md", "text", ""],
  ["data.csv", "json", "10", "extra"],
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ArgumentInputDemo() {
  const [args, setArgs] = React.useState<string[]>(PRESETS[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const command = ["summarize", ...args.filter((arg) => arg.trim() !== "")].join(" ")

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setArgs((current) => {
        const index = PRESETS.findIndex(
          (preset) => preset.length === current.length && preset.every((value, i) => value === current[i]),
        )
        return PRESETS[(index + 1) % PRESETS.length]
      })
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <ArgumentInput
        label="Tool arguments"
        definitions={[
          { label: "Input file", required: true, placeholder: "report.json" },
          { label: "Format", type: "select", options: ["json", "text", "markdown"] },
          { label: "Max items", type: "number", placeholder: "2" },
        ]}
        value={args}
        onValueChange={(next) => {
          setStopped(true)
          setArgs(next)
        }}
      />
      <p className="rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-all text-muted-foreground">
        {command}
      </p>
    </div>
  )
}
