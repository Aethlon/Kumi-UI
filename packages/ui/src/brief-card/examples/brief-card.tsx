import * as React from "react"

import { BriefCard } from "@kumi/ui/brief-card"

export default function BriefCardExample() {
  const [opened, setOpened] = React.useState(0)
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <BriefCard
        title="Launch decision brief"
        context="For the Monday product council"
        headline="Ship the pricing change behind a flag this week."
        points={[
          "Flag at 10% first, then ramp on metrics.",
          "Rollback is a single toggle.",
          "Support is briefed for the top five questions.",
        ]}
        status="ready"
        meta="Mina Rao · Mon 09:00 · Council"
        onOpen={() => {
          setOpened((value) => value + 1)
          setLast("launch brief")
        }}
      />
      <BriefCard
        title="Hiring freeze note"
        context="For team leads"
        headline="Hiring pauses until March; backfills exempt."
        status="draft"
        meta="People ops · Tue"
        onOpen={() => {
          setOpened((value) => value + 1)
          setLast("hiring note")
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Opened: {opened} · Last: {last}
      </p>
    </div>
  )
}
