"use client"

import * as React from "react"

import { TourPopover } from "@kumi/ui/tour-popover"

const STEPS = [
  {
    title: "Welcome to the lane",
    description: "Runs stream here the moment they start.",
  },
  {
    title: "Approvals need you",
    description: "Blocked runs surface here with full context.",
  },
  {
    title: "Ship when ready",
    description: "Deploy from the lane header once checks pass.",
  },
] as const

export function TourPopoverExample() {
  const [step, setStep] = React.useState(1)
  const [open, setOpen] = React.useState(false)
  const [finished, setFinished] = React.useState(false)
  const current = STEPS[step - 1]

  return (
    <div className="flex flex-col items-start gap-4">
      <TourPopover
        variant="tinted"
        open={open}
        currentStep={step}
        totalSteps={STEPS.length}
        title={current.title}
        description={current.description}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next) setStep(1)
        }}
        onNext={() => setStep((value) => Math.min(value + 1, STEPS.length))}
        onBack={() => setStep((value) => Math.max(value - 1, 1))}
        onSkip={() => setFinished(false)}
        onDone={() => {
          setFinished(true)
          setOpen(false)
        }}
      >
        Take the tour
      </TourPopover>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
        {finished ? "tour complete · 03 steps" : `at step 0${step} of 03`}
      </p>
    </div>
  )
}

export default TourPopoverExample
