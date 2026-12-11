import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StageTracker } from "./stage-tracker"
import { stageTrackerVariants } from "./stage-tracker.variants"
import Example from "./examples/stage-tracker"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as unknown as MediaQueryList,
  )
}

describe("StageTracker", () => {
  it("renders stage states and selects a stage detail", () => {
    const onSelectStage = vi.fn()
    const { container } = render(<StageTracker onSelectStage={onSelectStage} />)
    expect(screen.getByText("3/5 COMPLETE")).toBeTruthy()
    const deploy = screen.getByRole("button", { name: /Deploy, current/ })
    expect(deploy).toBeTruthy()
    expect(deploy.className).toContain("min-h-11")
    expect(deploy.className).toContain("active:scale-95")
    fireEvent.click(screen.getByRole("button", { name: /Build, complete/ }))
    expect(onSelectStage).toHaveBeenCalledWith(expect.objectContaining({ id: "build" }), 1)
    expect(screen.getByText("Image built in 2m 14s")).toBeTruthy()
    expect(screen.getByText("COMPLETE")).toBeTruthy()
    expect(container.querySelector('[data-slot="stage-tracker"]')?.getAttribute("data-selected")).toBe("build")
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

  it("living example advances the current stage on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      const { container } = render(<Example />)
      expect(screen.getByRole("button", { name: /Deploy, current/ })).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByRole("button", { name: /Verify, current/ })).toBeTruthy()
      expect(container.querySelector('[data-slot="stage-tracker"]')?.getAttribute("data-selected")).toBe("verify")
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
