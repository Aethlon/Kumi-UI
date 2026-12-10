import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { TimelineScrubber } from "./timeline-scrubber"
import Example from "./examples/timeline-scrubber"

const TICKS = [
  { value: 0, label: "0m" },
  { value: 50, label: "50m" },
  { value: 100, label: "100m" },
]

afterEach(cleanup)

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

  it("renders its interactive example", () => {
    render(<Example />)
    expect(screen.getByText("Deploy window")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Markers shown" }))
    expect(screen.getByRole("button", { name: "Markers hidden" })).toBeTruthy()
  })
})
