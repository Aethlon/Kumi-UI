import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunReplay } from "./run-replay"
import { runReplayVariants } from "./run-replay.variants"
import Example from "./examples/run-replay"

describe("RunReplay", () => {
  it("scrubs with the range and reports position", () => {
    const onScrub = vi.fn()
    render(<RunReplay durationSeconds={90} onScrub={onScrub} />)
    const slider = screen.getByRole("slider", { name: "Replay position" })
    fireEvent.change(slider, { target: { value: "30" } })
    expect(onScrub).toHaveBeenCalledWith(30)
    expect(screen.getByText(/00:30/)).toBeTruthy()
    expect(screen.getByText("33%")).toBeTruthy()
  })

  it("toggles play state and jumps to markers", () => {
    const onPlayingChange = vi.fn()
    render(<RunReplay durationSeconds={60} markers={[{ at: 20, label: "PLAN" }]} onPlayingChange={onPlayingChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Play replay" }))
    expect(onPlayingChange).toHaveBeenLastCalledWith(true)
    fireEvent.click(screen.getByRole("button", { name: "Pause replay" }))
    expect(onPlayingChange).toHaveBeenLastCalledWith(false)
    fireEvent.click(screen.getByRole("button", { name: /PLAN/ }))
    expect(screen.getAllByText(/00:20/).length).toBeGreaterThan(0)
  })

  it("supports the quiet variant", () => {
    expect(runReplayVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<RunReplay variant="quiet" durationSeconds={10} initialPosition={5} />)
    expect(screen.getByText(/00:05/)).toBeTruthy()
  })

  it("example readout follows scrubbing", () => {
    render(<Example />)
    fireEvent.change(screen.getByRole("slider", { name: "Replay position" }), { target: { value: "48" } })
    expect(screen.getByText(/POSITION \/ 48S/)).toBeTruthy()
  })

  it("publishes position, valuetext and motion-safe control icons", () => {
    const { container } = render(
      <RunReplay durationSeconds={90} initialPosition={15} markers={[{ at: 30, label: "PLAN" }]} />,
    )
    const section = container.querySelector('[data-slot="run-replay"]') as HTMLElement
    expect(section.getAttribute("data-position")).toBe("15")

    const slider = screen.getByRole("slider", { name: "Replay position" }) as HTMLInputElement
    expect(slider.getAttribute("aria-valuetext")).toBe("00:15 of 01:30")
    expect(slider.className).toContain("max-sm:min-h-11")

    fireEvent.change(slider, { target: { value: "45" } })
    expect(section.getAttribute("data-position")).toBe("45")
    expect(slider.getAttribute("aria-valuetext")).toBe("00:45 of 01:30")

    const play = screen.getByRole("button", { name: "Play replay" })
    expect(play.querySelector("span")?.className).toContain("motion-safe:animate")
    expect(screen.getByRole("group", { name: "Replay markers" }).className).toContain("s02-list-in")
  })
})
