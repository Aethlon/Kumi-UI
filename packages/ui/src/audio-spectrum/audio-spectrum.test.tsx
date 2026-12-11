import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AudioSpectrum } from "./audio-spectrum"

afterEach(cleanup)

describe("AudioSpectrum", () => {
  it("renders one band button per value with Hz labels and times", () => {
    const { container } = render(<AudioSpectrum values={[0.2, 0.9, 0.4]} duration={200} defaultProgress={0.5} />)
    expect(container.querySelector('[data-slot="audio-spectrum"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="audio-spectrum-bar"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: "632 Hz, 90 percent" })).toBeTruthy()
    expect(screen.getByText(/1:40 \/ 3:20/)).toBeTruthy()
    expect(screen.getByText("20 HZ")).toBeTruthy()
  })

  it("toggles play back to paused and uses a 44px play target", () => {
    render(<AudioSpectrum values={[0.5, 0.8]} />)
    const play = screen.getByRole("button", { name: "Play spectrum" })
    expect(play.className).toContain("size-11")
    fireEvent.click(play)
    const pause = screen.getByRole("button", { name: "Pause spectrum" })
    expect(pause.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(pause)
    expect(screen.getByRole("button", { name: "Play spectrum" })).toBeTruthy()
  })

  it("seeks on band click and reports hovered band", () => {
    const onProgressChange = vi.fn()
    const onBandHover = vi.fn()
    render(
      <AudioSpectrum
        values={[0.2, 0.9, 0.4]}
        duration={200}
        onProgressChange={onProgressChange}
        onBandHover={onBandHover}
      />,
    )
    const band = screen.getByRole("button", { name: "20 Hz, 20 percent" })
    fireEvent.mouseEnter(band)
    expect(onBandHover).toHaveBeenCalledWith(0, 0.2)
    expect(screen.getByText(/20 Hz - 20%/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "20 kHz, 40 percent" }))
    expect(onProgressChange).toHaveBeenCalledWith(1)
  })

  it("toggles playing through the built-in button", () => {
    const onPlayingChange = vi.fn()
    render(<AudioSpectrum values={[0.5]} onPlayingChange={onPlayingChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Play spectrum" }))
    expect(onPlayingChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Pause spectrum" })).toBeTruthy()
  })
})
