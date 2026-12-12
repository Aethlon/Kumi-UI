import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { RunTimeline } from "./run-timeline"
import type { RunTimelineStep } from "./run-timeline.types"

const STEPS: RunTimelineStep[] = [
  { id: "a", label: "Read the draft", detail: "Review v3, 6 pages", seconds: 1.1 },
  { id: "b", label: "Read the 10-Q", detail: "Quarter to 23 Nov 2025", seconds: 1.6 },
  { id: "c", label: "Tie out", seconds: 0.9 },
]

beforeEach(() => {
  // Autoplay never starts under reduced motion; jsdom defaults may claim it.
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe("RunTimeline", () => {
  it("renders controlled progress, counter, caption and durations", () => {
    render(
      <RunTimeline
        title="Q1 review"
        startedAt="09:08:01"
        steps={STEPS}
        current={1}
        progress={0.5}
      />,
    )
    expect(screen.getByText("1 of 3 finished")).toBeTruthy()
    // Caption above the playhead + steps-list row both carry the label.
    expect(screen.getAllByText("Read the 10-Q").length).toBeGreaterThan(0)
    expect(screen.getByText("1.1 s")).toBeTruthy()
    expect(screen.getAllByText("Working").length).toBeGreaterThan(0)
    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("1")
    expect(bar.getAttribute("aria-valuemax")).toBe("3")
    expect(bar.getAttribute("aria-valuetext")).toBe("1 of 3 finished")
  })

  it("autoplays through steps and finishes (fake timers)", () => {
    vi.useFakeTimers()
    const onFinish = vi.fn()
    render(
      <RunTimeline
        title="Auto run"
        steps={STEPS}
        autoplay
        stepMs={1000}
        onFinish={onFinish}
      />,
    )
    expect(screen.getByText("0 of 3 finished")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(1200)
    })
    expect(screen.getByText("1 of 3 finished")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(screen.getByText("3 of 3 finished")).toBeTruthy()
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it("Stop fires onStop and shows the Stopped pill", () => {
    vi.useFakeTimers()
    const onStop = vi.fn()
    render(<RunTimeline title="Auto run" steps={STEPS} autoplay onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: "Stop" }))
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Stopped")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Stop" })).toBeNull()
  })

  it("renders nothing when steps is empty", () => {
    const { container } = render(<RunTimeline steps={[]} />)
    expect(container.querySelector('[data-slot="run-timeline"]')).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<RunTimeline steps={STEPS} current={0} progress={0} />)
    expect(container.querySelector('[data-slot="run-timeline"]')).toBeTruthy()
  })
})
