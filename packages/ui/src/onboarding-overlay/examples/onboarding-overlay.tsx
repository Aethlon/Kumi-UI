"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OnboardingOverlay } from "@kumi/ui/onboarding-overlay"

export function OnboardingOverlayExample() {
  const [open, setOpen] = React.useState(true)
  const [note, setNote] = React.useState("Welcome overlay is showing.")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative flex min-h-72 items-start overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-normal text-foreground">Kumi workspace</p>
          <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
            first run · empty lane
          </p>
        </div>
        <OnboardingOverlay
          variant="brand"
          open={open}
          eyebrow="Welcome"
          title="Your workspace is ready"
          description="A sixty-second setup gets the first lane streaming."
          highlights={[
            "Connect a runner to this workspace",
            "Invite the crew to the approvals lane",
            "Pin the keyboard palette with ⌘K",
          ]}
          primaryActionLabel="Begin setup"
          secondaryActionLabel="Skip for now"
          onPrimaryAction={() => setNote("Setup started.")}
          onSecondaryAction={() => setNote("Setup skipped — lane stays empty.")}
          onDismiss={() => {
            setOpen(false)
            setNote("Welcome dismissed.")
          }}
        />
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={open}
          onClick={() => {
            setOpen(true)
            setNote("Welcome overlay is showing.")
          }}
        >
          Show welcome
        </Button>
        <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
      </div>
    </div>
  )
}

export default OnboardingOverlayExample
