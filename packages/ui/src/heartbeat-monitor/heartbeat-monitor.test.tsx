import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HeartbeatMonitor } from "./heartbeat-monitor"

afterEach(() => {
  cleanup()
})

describe("HeartbeatMonitor", () => {
  it("renders title, last beat in dotmatrix, and status", () => {
    const { container } = render(
      <HeartbeatMonitor
        title="worker-3"
        status="live"
        lastBeat="08:42:17"
        intervalLabel="EVERY 5S"
        beats={3}
      />,
    )
    expect(container.querySelector('[data-slot="heartbeat-monitor"]')).toBeTruthy()
    expect(screen.getByText("worker-3")).toBeTruthy()
    expect(screen.getByText("08:42:17")).toBeTruthy()
    expect(screen.getByText("EVERY 5S")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByRole("img", { name: "Heartbeat trace" })).toBeTruthy()
  })

  it("reflects stale and down states", () => {
    const { rerender } = render(<HeartbeatMonitor status="stale" lastBeat="08:40:02" />)
    expect(screen.getByText("Stale")).toBeTruthy()

    rerender(<HeartbeatMonitor status="down" lastBeat="08:31:55" />)
    expect(screen.getByText("Down")).toBeTruthy()
    expect(screen.getByText("08:31:55")).toBeTruthy()
  })

  it("clamps the beat count", () => {
    const { container } = render(<HeartbeatMonitor beats={99} />)
    expect(container.querySelector('[data-slot="heartbeat-monitor"]')?.getAttribute("data-beats")).toBe("6")
  })

  it("has no looping animation on the trace", () => {
    const { container } = render(<HeartbeatMonitor status="live" />)
    expect(container.querySelector('[data-slot="heartbeat-monitor"] · svg') !== null || container.querySelector("svg")).toBeTruthy()
    expect(container.innerHTML).not.toContain("animate-")
    expect(container.innerHTML).not.toContain("<style")
  })
})
