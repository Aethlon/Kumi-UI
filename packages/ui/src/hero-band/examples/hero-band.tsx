import { useState } from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { HeroBand } from "@kumi/ui/hero-band"

export default function HeroBandDemo() {
  const [align, setAlign] = useState<"left" | "center">("left")
  const [started, setStarted] = useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {(["left", "center"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={align === value ? "default" : "outline"}
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
          >
            {value === "left" ? "Align left" : "Center"}
          </Button>
        ))}
      </div>
      <HeroBand
        align={align}
        eyebrow="Kumi / Core"
        title="Calm surfaces for"
        accent="loud systems"
        description="Obsidian matte bands, hairline borders and purposeful telemetry signals — no gradient sheen, ever."
        meta="MIT / OPEN SOURCE"
        actions={
          <>
            <Button type="button" onClick={() => setStarted(true)}>
              {started ? "Exploring" : "Start exploring"}
              <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
            </Button>
            <Button type="button" variant="outline">
              Read the guide
            </Button>
          </>
        }
        media={
          <div className="flex flex-col gap-2 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
            <span className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm font-normal text-foreground">Miko Kato</span>
              <Badge variant="outline" className="font-dotmatrix">
                LIVE
              </Badge>
            </span>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              ROUTE / 07 · 08:42
            </span>
          </div>
        }
      />
    </div>
  )
}
