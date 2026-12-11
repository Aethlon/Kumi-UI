import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EventStream } from "./event-stream"
import Example from "./examples/event-stream"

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

const samples = [
  { id: "s1", title: "invoice.paid", time: "08:42", kind: "event" as const, source: "billing" },
  { id: "s2", title: "Deploy finished", time: "08:43", kind: "success" as const, source: "ci" },
]

describe("event-stream", () => {
  it("renders seeded events", () => {
    render(<EventStream defaultEvents={samples} />)
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    expect(screen.getByText("Deploy finished")).toBeTruthy()
    expect(screen.getByRole("log")).toBeTruthy()
  })

  it("emits the next sample event when uncontrolled", () => {
    render(<EventStream defaultEvents={[]} sampleEvents={samples} />)
    fireEvent.click(screen.getByRole("button", { name: "Emit event" }))
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Emit event" }))
    expect(screen.getByText("Deploy finished")).toBeTruthy()
  })

  it("clears uncontrolled events and calls onClear when controlled", () => {
    const onClear = vi.fn()
    const { rerender } = render(<EventStream defaultEvents={samples} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(screen.getByText(/No events yet/)).toBeTruthy()

    rerender(<EventStream events={samples} onClear={onClear} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("toggles pause state", () => {
    render(<EventStream defaultEvents={samples} sampleEvents={samples} autoAppend={false} />)
    const pause = screen.getByRole("button", { name: /Pause/ })
    fireEvent.click(pause)
    expect(screen.getByRole("button", { name: /Resume/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("rows pop in and header actions are 44px targets", () => {
    const { container } = render(<EventStream defaultEvents={samples} sampleEvents={samples} />)
    expect(container.querySelectorAll("li.s02-pop-in")).toHaveLength(2)
    for (const button of screen.getAllByRole("button")) {
      expect(button.className).toContain("min-h-11")
    }
    expect(container.querySelector("[data-live]")).toBeTruthy()
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("autoplays the next event every 2.6s, then hands over on interaction", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      const { container } = render(<Example />)
      const wrap = container.querySelector("[data-autoplay]")
      expect(wrap?.getAttribute("data-autoplay")).toBe("on")
      expect(screen.queryByText("Latency above budget")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("Latency above budget")).toBeTruthy()

      fireEvent.pointerDown(wrap as Element)
      expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.queryByText("Worker restarted")).toBeNull()
    })

    it("stays static under reduced motion (setup default)", () => {
      vi.useFakeTimers()
      const { container } = render(<Example />)
      expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.queryByText("Latency above budget")).toBeNull()
    })
  })
})
