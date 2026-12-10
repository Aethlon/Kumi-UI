import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VideoScrubber } from "./video-scrubber"

afterEach(cleanup)

const FRAMES = [
  { label: "Cold open", time: 0 },
  { label: "Studio wide", time: 18 },
  { label: "Finale", time: 142 },
]

function rangeInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input[type="range"]')
}

describe("VideoScrubber", () => {
  it("renders frames, times and a seek slider over the strip", () => {
    const { container } = render(<VideoScrubber duration={160} frames={FRAMES} defaultPosition={18} />)
    expect(container.querySelector('[data-slot="video-scrubber"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="video-scrubber-frame"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: "Seek to Studio wide at 0:18" })).toBeTruthy()
    expect(screen.getByText(/0:18 \/ 2:40/)).toBeTruthy()
    expect(screen.getByText(/Studio wide - 0:18/)).toBeTruthy()
    expect(rangeInput(container)).toBeTruthy()
  })

  it("seeks when a frame is clicked and reports hover", () => {
    const onPositionChange = vi.fn()
    const onFrameHover = vi.fn()
    render(
      <VideoScrubber duration={160} frames={FRAMES} onPositionChange={onPositionChange} onFrameHover={onFrameHover} />,
    )
    const frame = screen.getByRole("button", { name: "Seek to Finale at 2:22" })
    fireEvent.mouseEnter(frame)
    expect(onFrameHover).toHaveBeenCalledWith(FRAMES[2], 2)
    expect(screen.getByText(/Finale - 2:22/)).toBeTruthy()
    fireEvent.click(frame)
    expect(onPositionChange).toHaveBeenCalledWith(142)
  })

  it("slider moves the position and disabled locks controls", () => {
    const onPositionChange = vi.fn()
    const { container } = render(<VideoScrubber duration={160} frames={FRAMES} onPositionChange={onPositionChange} />)
    const input = rangeInput(container)
    fireEvent.change(input!, { target: { value: "42" } })
    expect(onPositionChange).toHaveBeenCalledWith(42)

    const { container: disabledContainer } = render(<VideoScrubber duration={160} frames={FRAMES} disabled />)
    const frame = disabledContainer.querySelector<HTMLButtonElement>('[data-slot="video-scrubber-frame"]')
    expect(frame?.disabled).toBe(true)
  })
})
