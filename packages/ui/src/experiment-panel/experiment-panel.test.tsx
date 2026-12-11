import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as MediaQueryList,
  )
}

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

  it("stepper buttons are 44px targets and the bar grows to its weights on mount", () => {
    const { container } = render(<ExperimentPanel />)
    for (const button of screen.getAllByRole("button")) {
      expect(button.className).toContain("min-h-11")
    }
    const segments = container.querySelectorAll('[aria-hidden="true"] > span')
    expect(segments[0]?.getAttribute("style")).toContain("width: 50%")
    expect(segments[1]?.getAttribute("style")).toContain("width: 30%")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("cycles the allocation presets every 2.6s", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      expect(screen.getByText("LAST CHANGE / BALANCED")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("LAST CHANGE / TOTAL=100% B=35%")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("LAST CHANGE / TOTAL=100% B=30%")).toBeTruthy()
      expect(screen.getByText("30%")).toBeTruthy()
    })
  })
})
