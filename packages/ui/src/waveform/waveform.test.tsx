import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Waveform } from "./waveform"

afterEach(cleanup)

describe("Waveform", () => {
  it("renders bars with a playhead and elapsed/total times", () => {
    const { container } = render(<Waveform values={[0.2, 0.8, 0.5]} duration={100} defaultProgress={0.5} />)
    expect(container.querySelector('[data-slot="waveform"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="waveform-bar"]')).toHaveLength(3)
    expect(container.querySelector('[data-slot="waveform-playhead"]')).toBeTruthy()
    expect(screen.getByText("0:50")).toBeTruthy()
    expect(screen.getByText("1:40")).toBeTruthy()
  })

  it("seeks when a bar is clicked and reports progress", () => {
    const onProgressChange = vi.fn()
    render(<Waveform values={[0.2, 0.8, 0.5]} duration={100} onProgressChange={onProgressChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Seek to 1:40" }))
    expect(onProgressChange).toHaveBeenCalledWith(1)
    expect(screen.getAllByText("1:40").length).toBeGreaterThanOrEqual(2)
  })

  it("toggles play state with the built-in button", () => {
    const onPlayingChange = vi.fn()
    render(<Waveform values={[0.5]} onPlayingChange={onPlayingChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Play waveform" }))
    expect(onPlayingChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Pause waveform" })).toBeTruthy()
  })
})
