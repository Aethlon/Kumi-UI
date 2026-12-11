import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VideoScrubber } from "./video-scrubber"
import Example from "./examples/video-scrubber"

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

  it("clears the hover readout on mouse leave and exposes active-frame state", () => {
    const { container } = render(<VideoScrubber duration={160} frames={FRAMES} defaultPosition={18} />)
    const root = container.querySelector('[data-slot="video-scrubber"]')
    expect(root?.getAttribute("data-active-frame")).toBe("1")
    expect(root?.getAttribute("data-position")).toBe("18")
    const frame = screen.getByRole("button", { name: "Seek to Finale at 2:22" })
    fireEvent.mouseEnter(frame)
    expect(screen.getByText(/Finale - 2:22/)).toBeTruthy()
    fireEvent.mouseLeave(frame)
    expect(screen.getByText(/Studio wide - 0:18/)).toBeTruthy()
    expect(frame.className).toContain("min-h-11")
    expect(frame.className).toContain("active:scale-[0.98]")
    expect(frame.className).toContain("ease-[var(--ease-snappy)]")
    fireEvent.click(frame)
    expect(root?.getAttribute("data-active-frame")).toBe("2")
    expect(root?.getAttribute("data-position")).toBe("142")
  })

  it("hands the living example over when a frame is seeked", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Seek to Montage at 1:15" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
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
