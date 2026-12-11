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

import { JobCard } from "./job-card"
import { jobCardVariants } from "./job-card.variants"
import Example from "./examples/job-card"

describe("JobCard", () => {
  it("renders running status, progress and duration", () => {
    render(<JobCard />)
    expect(screen.getByText("#J-4821 · STARTED 08:31")).toBeTruthy()
    expect(screen.getByText(/Loading 18,240 of 29,400 rows/)).toBeTruthy()
    expect(screen.getByText("04:12")).toBeTruthy()
    expect(screen.getByText("RUNNING")).toBeTruthy()
  })

  it("failed jobs get a retry action, running jobs a cancel action", () => {
    const onRetry = vi.fn()
    const onCancel = vi.fn()
    const { rerender } = render(<JobCard status="failed" onRetry={onRetry} onCancel={onCancel} />)
    expect(screen.queryByRole("button", { name: "Cancel job" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Retry job" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    rerender(<JobCard status="running" onRetry={onRetry} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel job" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(jobCardVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("progress meter settles at the percent after mount and actions are 44px", () => {
    render(<JobCard status="running" progress={62} onCancel={vi.fn()} />)
    const meter = screen.getByRole("progressbar", { name: /progress/ })
    expect(meter.getAttribute("aria-valuenow")).toBe("62")
    expect(screen.getByRole("button", { name: "Cancel job" }).className).toContain("min-h-11")
  })

  it("example cancel updates status and readout, then retry requeues", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel job" }))
    expect(screen.getByText("CANCELLED")).toBeTruthy()
    expect(screen.getByText("LAST CHANGE / CANCELLED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Retry job" }))
    expect(screen.getByText("QUEUED")).toBeTruthy()
    expect(screen.getByText("LAST CHANGE / RETRY QUEUED")).toBeTruthy()
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("advances progress to success on the 2.6s loop", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      expect(screen.getByText(/Loading 11,300 of 29,400 rows/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/Loading 19,700 of 29,400 rows/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("SUCCESS")).toBeTruthy()
      expect(screen.getByText("Imported 29,400 rows")).toBeTruthy()
      expect(screen.getByText("LAST CHANGE / SUCCESS")).toBeTruthy()
    })
  })
})
