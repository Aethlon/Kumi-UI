import * as React from "react"

import { CheckCircle, GitBranch, Lightning, Pulse, Star } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { IconStack, type IconStackItem } from "@kumi/ui/icon-stack"

const ITEMS: IconStackItem[] = [
  { label: "Checks passed", tone: "emerald", icon: <CheckCircle size={16} weight="light" /> },
  { label: "Branch main", tone: "sky", icon: <GitBranch size={16} weight="light" /> },
  { label: "Latency nominal", tone: "brand", icon: <Pulse size={16} weight="light" /> },
  { label: "Fast lane", tone: "amber", icon: <Lightning size={16} weight="light" /> },
  { label: "Starred", tone: "violet", icon: <Star size={16} weight="light" /> },
]

export default function IconStackExample() {
  const [max, setMax] = React.useState(3)
  const [size, setSize] = React.useState<"sm" | "default" | "lg">("default")

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Icon stack options">
        {[2, 3, 5].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            onClick={() => setMax(value)}
            className="min-h-9 sm:min-h-7"
          >
            Show {value}
          </Button>
        ))}
        {(["sm", "default", "lg"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={size === value ? "default" : "secondary"}
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="min-h-9 capitalize sm:min-h-7"
          >
            {value}
          </Button>
        ))}
      </div>
      <IconStack items={ITEMS} max={max} size={size} label="Run signals" />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {ITEMS.length} signals - size {size}
      </p>
    </div>
  )
}
