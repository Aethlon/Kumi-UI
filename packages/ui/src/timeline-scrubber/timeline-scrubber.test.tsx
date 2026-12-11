import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TimelineScrubber } from "./timeline-scrubber"
import Example from "./examples/timeline-scrubber"

const TICKS = [
  { value: 0, label: "0m" },
  { value: 50, label: "50m" },
  { value: 100, label: "100m" },
]

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})


/* jsdom's setup reports reduced motion; these tests exercise the live loop. */
function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", { configurable: true, writable: true, value: original })
}
describe("TimelineScrubber", () => {
  it("renders the playhead readout and ruler ticks", () => {
    const { container } = render(
      <TimelineScrubber
        label="Deploy window"
        value={50}
        ticks={TICKS}
        markers={[{ value: 50, label: "Deploy live" }]}
        formatValue={(v) => `T+${v}m`}
      />,
    )
    expect(screen.getByText("Deploy window")).toBeTruthy()
    expect(screen.getByText("50m")).toBeTruthy()
    expect(screen.getByText("Deploy live")).toBeTruthy()
    // Base UI keeps thumbs visibility-hidden until measured (jsdom has no
    // layout), so assert on the underlying range input instead of role queries.
    const input = container.querySelector('input[type="range"]')
    expect(input?.getAttribute("aria-valuenow")).toBe("50")
  })

  it("toggles playback from the play button", () => {
    render(<TimelineScrubber label="Clock" defaultValue={10} />)
    fireEvent.click(screen.getByRole("button", { name: "Play timeline" }))
    expect(screen.getByRole("button", { name: "Pause timeline" }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    fireEvent.click(screen.getByRole("button", { name: "Pause timeline" }))
    expect(screen.getByRole("button", { name: "Play timeline" })).toBeTruthy()
  })

  it("reflects a controlled value change in the readout", () => {
    const { rerender } = render(
      <TimelineScrubber label="Clock" value={10} formatValue={(v) => `${v}s`} />,
    )
    expect(screen.getAllByText("10s").length).toBeGreaterThan(0)
    rerender(<TimelineScrubber label="Clock" value={42} formatValue={(v) => `${v}s`} />)
    expect(screen.getAllByText("42s").length).toBeGreaterThan(0)
  })

  it("exposes the controlled playhead value on its range input", () => {
    const { container } = render(<TimelineScrubber label="Clock" value={10} />)
    const input = container.querySelector('input[type="range"]')
    expect(input?.getAttribute("aria-valuenow")).toBe("10")
    expect(screen.getByRole("group", { name: "Clock" })).toBeTruthy()
  })

  it("gives the play control a 44px target", () => {
    render(<TimelineScrubber label="Clock" defaultValue={10} />)
    const playButton = screen.getByRole("button", { name: "Play timeline" })
    expect(playButton.className).toContain("min-h-11")
    expect(playButton.className).toContain("min-w-11")
  })

  it("example autoplay walks the playhead and hands over on press", () => {
    vi.useFakeTimers()
    const restoreMotion = allowMotion()
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]")
    expect(screen.getByText("Deploy window")).toBeTruthy()
    expect(screen.getAllByText("T+26m").length).toBeGreaterThan(0)

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByText("T+47m").length).toBeGreaterThan(0)

    if (loop) fireEvent.pointerDown(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("handed-over")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByText("T+47m").length).toBeGreaterThan(0)
    expect(screen.queryAllByText("T+68m")).toHaveLength(0)
    restoreMotion()
  })
})
