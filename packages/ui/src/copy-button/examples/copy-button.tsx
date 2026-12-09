import * as React from "react"

import { CopyButton } from "@kumi/ui/copy-button"

type CopyButtonProps = React.ComponentProps<typeof CopyButton>

const PRESETS: {
  value: string
  label: string
  text: string
  variant: NonNullable<CopyButtonProps["variant"]>
  size: NonNullable<CopyButtonProps["size"]>
  buttonLabel?: string
  copiedLabel?: string
}[] = [
  {
    value: "outline",
    label: "Outline",
    text: "npm install @kumi/ui",
    variant: "outline",
    size: "default",
  },
  {
    value: "secondary",
    label: "Secondary",
    text: "AETHLON-02 / REV 2.4.0",
    variant: "secondary",
    size: "default",
  },
  {
    value: "ghost",
    label: "Ghost · sm",
    text: "skipped telemetry",
    variant: "ghost",
    size: "sm",
    buttonLabel: "Copy payload",
    copiedLabel: "Payload copied",
  },
  {
    value: "icon",
    label: "Icon only",
    text: "icon-only copy",
    variant: "outline",
    size: "icon",
    buttonLabel: "",
  },
]

export default function CopyButtonDemo() {
  const [active, setActive] = React.useState(PRESETS[0])
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-center gap-4">
      <CopyButton
        key={active.value}
        variant={active.variant}
        size={active.size}
        text={active.text}
        label={active.buttonLabel}
        copiedLabel={active.copiedLabel}
        {...(active.buttonLabel === "" ? { "aria-label": "Copy snippet" } : {})}
        onCopy={() => setLastCopied(active.text)}
      />
      <div
        role="group"
        aria-label="CopyButton variant"
        className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl bg-muted p-1"
      >
        {PRESETS.map((preset) => {
          const isActive = preset.value === active.value
          return (
            <button
              key={preset.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(preset)}
              className={
                isActive
                  ? "inline-flex min-h-9 items-center justify-center rounded-xl bg-card px-3 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "inline-flex min-h-9 items-center justify-center rounded-xl px-3 text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {preset.label}
            </button>
          )
        })}
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {lastCopied ? `LAST: ${lastCopied}` : "NOTHING COPIED YET"}
      </p>
    </div>
  )
}
