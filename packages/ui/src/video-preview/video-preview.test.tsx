import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/video-preview"
import { VideoPreview } from "./video-preview"

afterEach(cleanup)

describe("VideoPreview", () => {
  it("renders its canonical example with title and time readout", () => {
    render(<Example />)

    expect(screen.getByText("Agent run replay — takeoff")).toBeTruthy()
    expect(screen.getByText("00:12 / 01:36")).toBeTruthy()
    expect(screen.getAllByText("Preview")).toHaveLength(2)
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<VideoPreview title="Clip" />)
    expect(container.querySelector('[data-slot="video-preview"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="video-preview-thumb"]'),
    ).toBeTruthy()
  })

  it("toggles play mode from the centre button", () => {
    render(<VideoPreview title="Clip" duration={96} />)

    const play = screen.getByRole("button", { name: "Play preview" })
    fireEvent.click(play)

    const pause = screen.getByRole("button", { name: "Pause preview" })
    expect(pause.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Playing")).toBeTruthy()

    fireEvent.click(pause)
    expect(
      screen.getByRole("button", { name: "Play preview" }),
    ).toBeTruthy()
    expect(screen.getByText("Preview")).toBeTruthy()
  })

  it("toggles mute from the mute button", () => {
    render(<VideoPreview title="Clip" />)

    const mute = screen.getByRole("button", { name: "Mute preview" })
    fireEvent.click(mute)

    const unmute = screen.getByRole("button", { name: "Unmute preview" })
    expect(unmute.getAttribute("aria-pressed")).toBe("true")
  })

  it("fires onPlayingChange when play is pressed", () => {
    const onPlayingChange = vi.fn()
    render(
      <VideoPreview title="Clip" onPlayingChange={onPlayingChange} />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Play preview" }))

    expect(onPlayingChange).toHaveBeenCalledWith(true)
  })

  it("seeks with the keyboard on the progress slider", () => {
    render(<VideoPreview title="Clip" duration={96} />)

    const slider = screen.getByRole("slider", { name: "Seek preview" })
    expect(slider.getAttribute("aria-valuenow")).toBe("0")

    fireEvent.keyDown(slider, { key: "ArrowRight" })
    expect(screen.getByText("00:05 / 01:36")).toBeTruthy()
    expect(slider.getAttribute("aria-valuenow")).toBe("5")

    fireEvent.keyDown(slider, { key: "End" })
    expect(screen.getByText("01:36 / 01:36")).toBeTruthy()
    expect(screen.getByText("Ended")).toBeTruthy()
  })

  it("seeks by clicking the progress line", () => {
    render(<VideoPreview title="Clip" duration={96} />)

    const slider = screen.getByRole("slider", { name: "Seek preview" })
    vi.spyOn(slider, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      width: 100,
      height: 24,
      top: 0,
      right: 100,
      bottom: 24,
      left: 0,
      toJSON: () => ({}),
    })

    fireEvent.click(slider, { clientX: 48 })
    expect(screen.getByText("00:46 / 01:36")).toBeTruthy()
  })

  it("gives the seek line and icon buttons 44px touch targets on touch screens", () => {
    render(<VideoPreview title="Clip" />)

    const slider = screen.getByRole("slider", { name: "Seek preview" })
    expect(slider.className).toContain("h-11")
    expect(screen.getByRole("button", { name: "Mute preview" }).className).toContain(
      "size-11",
    )
    expect(screen.getByRole("button", { name: "Fullscreen preview" }).className).toContain(
      "size-11",
    )
  })

  it("starts the example in the reduced-motion static state and hands over on press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("calls onFullscreen from the fullscreen button", () => {
    const onFullscreen = vi.fn()
    render(<VideoPreview title="Clip" onFullscreen={onFullscreen} />)

    fireEvent.click(
      screen.getByRole("button", { name: "Fullscreen preview" }),
    )
    expect(onFullscreen).toHaveBeenCalledTimes(1)
  })
})
