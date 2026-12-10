import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StageTracker } from "./stage-tracker"
import { stageTrackerVariants } from "./stage-tracker.variants"
import Example from "./examples/stage-tracker"

describe("StageTracker", () => {
  it("renders stage states and selects a stage detail", () => {
    const onSelectStage = vi.fn()
    render(<StageTracker onSelectStage={onSelectStage} />)
    expect(screen.getByText("3/5 COMPLETE")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Deploy, current/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Build, complete/ }))
    expect(onSelectStage).toHaveBeenCalledWith(expect.objectContaining({ id: "build" }), 1)
    expect(screen.getByText("Image built in 2m 14s")).toBeTruthy()
    expect(screen.getByText("COMPLETE")).toBeTruthy()
  })

  it("derives states from currentIndex and variants apply", () => {
    render(
      <StageTracker
        stages={[
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
          { id: "c", label: "Gamma" },
        ]}
        currentIndex={1}
      />,
    )
    expect(screen.getByRole("button", { name: /Alpha, complete/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Beta, current/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Gamma, pending/ })).toBeTruthy()
    expect(stageTrackerVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example readout follows node selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Verify, pending/ }))
    expect(screen.getByText("SELECTED STAGE / VERIFY")).toBeTruthy()
  })
})
