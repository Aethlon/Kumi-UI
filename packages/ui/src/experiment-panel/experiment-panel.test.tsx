import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExperimentPanel } from "./experiment-panel"
import { experimentPanelVariants } from "./experiment-panel.variants"
import Example from "./examples/experiment-panel"

describe("ExperimentPanel", () => {
  it("steps allocations and warns when the total drifts off 100%", () => {
    const onWeightsChange = vi.fn()
    render(<ExperimentPanel onWeightsChange={onWeightsChange} />)
    expect(screen.getByText("TOTAL 100%")).toBeTruthy()
    expect(screen.getByText("ALLOCATION BALANCED / 100%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Increase Variant B allocation by 5" }))
    expect(onWeightsChange).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ id: "b", weight: 35 })]),
    )
    expect(screen.getByText("TOTAL MUST BE 100% / NOW 105%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Decrease Variant B allocation by 5" }))
    expect(screen.getByText("ALLOCATION BALANCED / 100%")).toBeTruthy()
  })

  it("empty variants show a fallback and variants apply", () => {
    render(<ExperimentPanel variants={[]} />)
    expect(screen.getByText("No variants yet.")).toBeTruthy()
    expect(experimentPanelVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example readout follows allocation changes", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Decrease Control A allocation by 5" }))
    expect(screen.getByText("LAST CHANGE / TOTAL=95% B=30%")).toBeTruthy()
  })
})
