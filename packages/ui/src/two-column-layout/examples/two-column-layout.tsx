import { useState } from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { TwoColumnLayout } from "@kumi/ui/two-column-layout"

type Ratio = "equal" | "lead" | "trail"

const RATIOS: { value: Ratio; label: string }[] = [
  { value: "equal", label: "Equal" },
  { value: "lead", label: "Lead wide" },
  { value: "trail", label: "Trail wide" },
]

export default function TwoColumnLayoutDemo() {
  const [ratio, setRatio] = useState<Ratio>("lead")
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {RATIOS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={ratio === option.value ? "default" : "outline"}
            aria-pressed={ratio === option.value}
            onClick={() => setRatio(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Ratio / {ratio}
        </span>
      </div>
      <TwoColumnLayout
        variant={ratio}
        surface="well"
        lead={
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit font-dotmatrix uppercase">
              Article
            </Badge>
            <p className="text-sm font-normal text-foreground">
              The lead column carries the primary reading flow.
            </p>
            <p className="text-sm font-normal text-muted-foreground">
              At 390px the columns stack with the lead first, so the story
              never starts below the fold of side notes.
            </p>
          </div>
        }
        trail={
          <div className="flex flex-col gap-2">
            <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
              Side notes
            </span>
            <p className="text-sm font-normal text-muted-foreground">
              Secondary context lives in the well.
            </p>
            <Button
              type="button"
              size="sm"
              variant={acknowledged ? "default" : "outline"}
              aria-pressed={acknowledged}
              onClick={() => setAcknowledged((value) => !value)}
            >
              {acknowledged ? "Acknowledged" : "Acknowledge"}
            </Button>
          </div>
        }
      />
    </div>
  )
}
