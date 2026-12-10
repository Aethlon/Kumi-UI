"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CoachMark } from "@kumi/ui/coach-mark"

export function CoachMarkExample() {
  const [visible, setVisible] = React.useState(true)
  const [note, setNote] = React.useState("Anchored below the target panel.")

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="relative rounded-2xl border border-border/35 bg-background/85 p-4">
        <p className="text-sm font-normal text-foreground">Approvals queue</p>
        <p className="mt-1 font-dotmatrix text-[0.6875rem] text-muted-foreground">
          waiting · 02 runs
        </p>
        {visible ? (
          <div className="mt-6 flex justify-start">
            <CoachMark
              variant="brand"
              index="01"
              title="Approvals land here"
              description="Blocked runs wait for a human decision, with full context attached."
              actionLabel="Review queue"
              dismissLabel="Later"
              placement="top"
              closeLabel="Dismiss coach mark"
              onAction={() => setNote("Queue review requested.")}
              onDismiss={() => {
                setVisible(false)
                setNote("Coach mark dismissed.")
              }}
            />
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={visible}
          onClick={() => {
            setVisible(true)
            setNote("Coach mark shown again.")
          }}
        >
          Show coach mark
        </Button>
        <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
      </div>
    </div>
  )
}

export default CoachMarkExample
