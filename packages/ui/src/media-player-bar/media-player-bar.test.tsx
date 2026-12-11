import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MediaPlayerBar } from "./media-player-bar"
import Example from "./examples/media-player-bar"

afterEach(cleanup)

function rangeInputs(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'))
}

describe("MediaPlayerBar", () => {
  it("renders transport, times and seek/volume sliders", () => {
    const { container } = render(
      <MediaPlayerBar title="Night Drive" subtitle="The North Loop" duration={214} defaultPosition={30} />,
    )
    expect(container.querySelector('[data-slot="media-player-bar"]')).toBeTruthy()
    expect(screen.getByText("Night Drive")).toBeTruthy()
    expect(screen.getByText("The North Loop")).toBeTruthy()
    expect(screen.getAllByText("0:30").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("-3:04")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Play" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Previous" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next" })).toBeTruthy()
    expect(rangeInputs(container)).toHaveLength(2)
    expect(screen.getByText("70%")).toBeTruthy()
  })

  it("toggles play and skips by 10 seconds", () => {
    const onPlayingChange = vi.fn()
    const onPositionChange = vi.fn()
    render(
      <MediaPlayerBar
        duration={214}
        defaultPosition={30}
        onPlayingChange={onPlayingChange}
        onPositionChange={onPositionChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(onPlayingChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy()
    // Stop the simulated tick before interacting further.
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))

    fireEvent.click(screen.getByRole("button", { name: "Forward 10 seconds" }))
    expect(onPositionChange).toHaveBeenCalledWith(40)
    fireEvent.click(screen.getByRole("button", { name: "Back 10 seconds" }))
    expect(onPositionChange).toHaveBeenCalledWith(30)
  })

  it("seek slider moves position and next/previous fall back sensibly", () => {
    const onPositionChange = vi.fn()
    const { container } = render(<MediaPlayerBar duration={214} onPositionChange={onPositionChange} />)
    const [seek] = rangeInputs(container)
    fireEvent.change(seek!, { target: { value: "42" } })
    expect(onPositionChange).toHaveBeenCalledWith(42)

    fireEvent.click(screen.getByRole("button", { name: "Previous" }))
    expect(onPositionChange).toHaveBeenCalledWith(0)
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(onPositionChange).toHaveBeenCalledWith(214)
  })

  it("marks the playing state and breathes the live indicator", () => {
    const { container } = render(<MediaPlayerBar duration={100} defaultPlaying={false} />)
    const bar = container.querySelector('[data-slot="media-player-bar"]')
    expect(bar?.getAttribute("data-playing")).toBeNull()
    expect(screen.getByText("PAUSED")).toBeTruthy()
    expect(screen.getByText("PAUSED").querySelector(".s02-breathe")).toBeNull()

    cleanup()
    const playing = render(<MediaPlayerBar duration={100} defaultPlaying />)
    expect(playing.container.querySelector('[data-slot="media-player-bar"]')?.getAttribute("data-playing")).toBe("true")
    expect(screen.getByText("PLAYING").querySelector(".s02-breathe")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
  })

  it("keeps the mute button reachable on narrow screens", () => {
    render(<MediaPlayerBar duration={100} />)
    expect(screen.getByRole("button", { name: "Mute" })).toBeTruthy()
  })

  it("living example autoplays and hands over on transport interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByText(/Track 1\/3 - paused/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/Track 1\/3 - playing/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
  })

  it("mute toggles the volume readout and disabled locks transport", () => {
    render(<MediaPlayerBar duration={100} disabled />)
    const mute = screen.getByRole("button", { name: "Mute" }) as HTMLButtonElement
    expect(mute.disabled).toBe(true)
    const play = screen.getByRole("button", { name: "Play" }) as HTMLButtonElement
    expect(play.disabled).toBe(true)

    cleanup()
    render(<MediaPlayerBar duration={100} defaultVolume={80} />)
    fireEvent.click(screen.getByRole("button", { name: "Mute" }))
    expect(screen.getByText("0%")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Unmute" })).toBeTruthy()
  })
})
