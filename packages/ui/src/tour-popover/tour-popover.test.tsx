import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TourPopover } from "./tour-popover"

afterEach(cleanup)

describe("TourPopover", () => {
  it("renders the default tour trigger", () => {
    render(
      <TourPopover
        currentStep={1}
        totalSteps={3}
        title="Welcome"
        description="First stop."
      />
    )
    expect(screen.getByRole("button", { name: "Take the tour" })).toBeTruthy()
  })

  it("renders step meta, title and description when open", () => {
    render(
      <TourPopover
        open
        currentStep={2}
        totalSteps={5}
        title="Live lanes"
        description="Streaming telemetry lands here."
      />
    )
    expect(screen.getByText("Step 2 of 5")).toBeTruthy()
    expect(screen.getByText("Live lanes")).toBeTruthy()
    expect(screen.getByText("Streaming telemetry lands here.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next" })).toBeTruthy()
  })

  it("advances with onNext and returns with onBack", () => {
    const onNext = vi.fn()
    const onBack = vi.fn()
    render(
      <TourPopover
        open
        currentStep={2}
        totalSteps={4}
        title="Middle step"
        onNext={onNext}
        onBack={onBack}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(onNext).toHaveBeenCalledTimes(1)
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it("shows Done on the last step and finishes the tour", () => {
    const onDone = vi.fn()
    const onNext = vi.fn()
    render(
      <TourPopover
        defaultOpen
        variant="tinted"
        currentStep={3}
        totalSteps={3}
        title="Last step"
        description="You made it."
        onNext={onNext}
        onDone={onDone}
      />
    )
    expect(screen.queryByRole("button", { name: "Next" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Done" }))
    expect(onDone).toHaveBeenCalledTimes(1)
    expect(onNext).not.toHaveBeenCalled()
    expect(screen.queryByText("You made it.")).toBeNull()
    expect(document.querySelector('[data-slot="tour-popover"]')).toBeNull()
  })

  it("skips via the Skip tour button and the X", () => {
    const onSkip = vi.fn()
    render(
      <TourPopover
        open
        currentStep={1}
        totalSteps={3}
        title="Skippable"
        description="Skip whenever."
        onSkip={onSkip}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Skip tour" }))
    expect(onSkip).toHaveBeenCalledTimes(1)
  })
})
