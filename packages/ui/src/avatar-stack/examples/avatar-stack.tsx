import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AvatarStack, type AvatarStackPerson } from "@kumi/ui/avatar-stack"

const PEOPLE: AvatarStackPerson[] = [
  { name: "Miko Tanaka", initials: "MT", tone: "sky" },
  { name: "Keropunk", initials: "KP", tone: "emerald" },
  { name: "Yuki Oni", initials: "YO", tone: "rose" },
  { name: "CRT Zero", initials: "CZ", tone: "violet" },
  { name: "Ada Lovelace", initials: "AL", tone: "amber" },
  { name: "Grace Hopper", initials: "GH", tone: "brand" },
]

type StackSize = "sm" | "default" | "lg"

export default function AvatarStackExample() {
  const [max, setMax] = React.useState(3)
  const [size, setSize] = React.useState<StackSize>("default")

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Avatar stack options">
        {[2, 3, 4].map((value) => (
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
      <AvatarStack people={PEOPLE} max={max} size={size} label="Workspace members" />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Showing {Math.min(max, PEOPLE.length)} of {PEOPLE.length} - size {size}
      </p>
    </div>
  )
}
