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

import { JobRow } from "./job-row"
import { jobRowVariants } from "./job-row.variants"
import Example from "./examples/job-row"

describe("JobRow", () => {
  it("renders name, id, status and duration; retry fires only when failed/cancelled", () => {
    const onRetry = vi.fn()
    const { rerender } = render(
      <JobRow name="Nightly import" jobId="#J-4821" status="failed" duration="04:12" onRetry={onRetry} />,
    )
    expect(screen.getByText("#J-4821")).toBeTruthy()
    expect(screen.getByText("04:12")).toBeTruthy()
    expect(screen.getAllByText("FAILED").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Retry Nightly import" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    rerender(<JobRow name="Nightly import" status="running" duration="01:00" onRetry={onRetry} />)
    expect(screen.queryByRole("button", { name: "Retry Nightly import" })).toBeNull()
  })

  it("row click selects and variants apply", () => {
    const onSelect = vi.fn()
    render(<JobRow name="Nightly import" status="queued" onSelect={onSelect} />)
    fireEvent.click(screen.getByText("Nightly import"))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(jobRowVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example retry updates status and readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Retry Nightly warehouse import" }))
    expect(screen.getByText("LAST CHANGE / RETRY QUEUED · STATUS / QUEUED")).toBeTruthy()
  })

  it("row is keyboard activatable when onSelect is provided, retry is 44px", () => {
    const onSelect = vi.fn()
    const onRetry = vi.fn()
    const { container } = render(
      <JobRow name="Nightly import" status="failed" onSelect={onSelect} onRetry={onRetry} />,
    )
    const row = container.querySelector('[data-slot="job-row"]')
    expect(row?.getAttribute("tabindex")).toBe("0")
    fireEvent.keyDown(row as Element, { key: "Enter" })
    fireEvent.keyDown(row as Element, { key: " " })
    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(screen.getByRole("button", { name: "Retry Nightly import" }).className).toContain("min-h-11")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("cycles statuses every 2.6s", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      expect(screen.getByText(/STATUS \/ FAILED/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/STATUS \/ QUEUED/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/STATUS \/ RUNNING/)).toBeTruthy()
    })
  })
})
