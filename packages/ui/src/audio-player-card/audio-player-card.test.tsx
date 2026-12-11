import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AudioPlayerCard } from "./audio-player-card"
import type { AudioPlayerTrack } from "./audio-player-card.types"
import Example from "./examples/audio-player-card"

afterEach(cleanup)

const TRACKS: AudioPlayerTrack[] = [
  { id: "night-drive", title: "Night Drive", artist: "The North Loop", album: "Signals", duration: 214 },
  { id: "half-light", title: "Half Light", artist: "June Park", album: "Signals", duration: 187 },
  { id: "static-bloom", title: "Static Bloom", artist: "Fern & Co", album: "Greenhouse", duration: 243 },
]

function rangeInputs(container: HTMLElement) {
  // Base UI sliders render a visually hidden native range input inside the thumb.
  return Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'))
}

describe("AudioPlayerCard", () => {
  it("renders artwork thumb, title/artist, times and paused badge", () => {
    const { container } = render(<AudioPlayerCard tracks={TRACKS} />)

    expect(container.querySelector('[data-slot="audio-player-card"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="audio-player-card-artwork"]')).toBeTruthy()
    expect(screen.getByText("Night Drive")).toBeTruthy()
    expect(screen.getByText("The North Loop · Signals")).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
    expect(screen.getByText("01 / 03")).toBeTruthy()
    expect(screen.getByText("0:00")).toBeTruthy()
    expect(screen.getByText("-3:34")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Play" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Previous track" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next track" })).toBeTruthy()
  })

  it("toggles play and pause, flipping the badge and button label", () => {
    render(<AudioPlayerCard tracks={TRACKS} />)

    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy()
    expect(screen.getByText("Playing")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(screen.getByRole("button", { name: "Play" })).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("moves to next and previous tracks and disables prev at the start", () => {
    render(<AudioPlayerCard tracks={TRACKS} />)

    const previous = screen.getByRole("button", { name: "Previous track" }) as HTMLButtonElement
    expect(previous.disabled).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: "Next track" }))
    expect(screen.getByText("Half Light")).toBeTruthy()
    expect(screen.getByText("02 / 03")).toBeTruthy()
    expect(previous.disabled).toBe(false)

    fireEvent.click(previous)
    expect(screen.getByText("Night Drive")).toBeTruthy()
    expect(screen.getByText("01 / 03")).toBeTruthy()
    expect(previous.disabled).toBe(true)
  })

  it("disables next on the last track", () => {
    render(<AudioPlayerCard tracks={TRACKS} defaultTrackIndex={2} />)

    const next = screen.getByRole("button", { name: "Next track" }) as HTMLButtonElement
    expect(next.disabled).toBe(true)
    expect(screen.getByText("Static Bloom")).toBeTruthy()
  })

  it("reports controlled transport changes through callbacks", () => {
    const onTrackIndexChange = vi.fn()
    const onPlayingChange = vi.fn()
    render(
      <AudioPlayerCard
        tracks={TRACKS}
        trackIndex={0}
        playing={false}
        onTrackIndexChange={onTrackIndexChange}
        onPlayingChange={onPlayingChange}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Next track" }))
    expect(onTrackIndexChange).toHaveBeenCalledTimes(1)
    expect(onTrackIndexChange.mock.calls[0]?.[0]).toBe(1)
    expect(onTrackIndexChange.mock.calls[0]?.[1]).toEqual(TRACKS[1])

    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(onPlayingChange).toHaveBeenCalledWith(true)
  })

  it("seek slider moves the playhead time", () => {
    const onPositionChange = vi.fn()
    const { container } = render(
      <AudioPlayerCard tracks={TRACKS} onPositionChange={onPositionChange} />,
    )
    const [seekInput] = rangeInputs(container)
    expect(seekInput).toBeTruthy()
    expect(seekInput?.getAttribute("aria-valuenow")).toBe("0")

    fireEvent.change(seekInput!, { target: { value: "42" } })

    expect(onPositionChange).toHaveBeenCalledWith(42)
    expect(seekInput?.getAttribute("aria-valuenow")).toBe("42")
    expect(screen.getByText("0:42")).toBeTruthy()
    expect(screen.getByText("-2:52")).toBeTruthy()
  })

  it("volume slider changes the volume readout", () => {
    const onVolumeChange = vi.fn()
    const { container } = render(
      <AudioPlayerCard tracks={TRACKS} defaultVolume={70} onVolumeChange={onVolumeChange} />,
    )
    const [, volumeInput] = rangeInputs(container)
    expect(volumeInput).toBeTruthy()
    expect(screen.getByText("70%")).toBeTruthy()

    fireEvent.change(volumeInput!, { target: { value: "85" } })

    expect(onVolumeChange).toHaveBeenCalledWith(85)
    expect(volumeInput?.getAttribute("aria-valuenow")).toBe("85")
    expect(screen.getByText("85%")).toBeTruthy()
  })

  it("queue switch expands the track list and selecting a row plays it", () => {
    render(<AudioPlayerCard tracks={TRACKS} />)

    expect(screen.queryByRole("list", { name: "Queue" })).toBeNull()

    const queueSwitch = screen.getByRole("switch", { name: "Queue" })
    expect(queueSwitch.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(queueSwitch)
    expect(queueSwitch.getAttribute("aria-checked")).toBe("true")

    expect(screen.getByRole("list", { name: "Queue" })).toBeTruthy()
    expect(screen.getByText("Now")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Play Static Bloom by Fern & Co" }))
    // Header title plus the queue row both show the selected track.
    expect(screen.getAllByText("Static Bloom").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("03 / 03")).toBeTruthy()
    // Queue selection starts simulated playback.
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy()

    // Stop the simulated tick before unmount assertions finish.
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
  })

  it("plays the queue exit before unmounting it", () => {
    vi.useFakeTimers()
    try {
      const { container } = render(<AudioPlayerCard tracks={TRACKS} />)
      const queueSwitch = screen.getByRole("switch", { name: "Queue" })
      fireEvent.click(queueSwitch)
      const queue = container.querySelector('[data-slot="audio-player-card-queue"]') as HTMLElement
      expect(queue.getAttribute("data-state")).toBe("open")
      expect(queue.className).toContain("s02-menu-in")

      fireEvent.click(queueSwitch)
      // Exit runs first: the panel stays mounted in its closing state…
      expect(queue.getAttribute("data-state")).toBe("closing")
      expect(queue.className).toContain("s02-menu-out")
      // …and unmounts only after the exit window.
      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(container.querySelector('[data-slot="audio-player-card-queue"]')).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/TRACK 1\/3/)).toBeTruthy()
  })

  it("renders an empty state with disabled transport when there are no tracks", () => {
    render(<AudioPlayerCard tracks={[]} defaultQueueOpen />)

    expect(screen.getByText("No track selected")).toBeTruthy()
    expect(screen.getByText("Queue is empty")).toBeTruthy()
    const play = screen.getByRole("button", { name: "Play" }) as HTMLButtonElement
    expect(play.disabled).toBe(true)
  })

  it("disables all transport controls when disabled", () => {
    render(<AudioPlayerCard tracks={TRACKS} disabled defaultTrackIndex={1} />)

    for (const name of ["Previous track", "Play", "Next track"] as const) {
      const button = screen.getByRole("button", { name }) as HTMLButtonElement
      expect(button.disabled).toBe(true)
    }
    const queueSwitch = screen.getByRole("switch", { name: "Queue" })
    expect(queueSwitch.getAttribute("aria-disabled")).toBe("true")
  })
})
