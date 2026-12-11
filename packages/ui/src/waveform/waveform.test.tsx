import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Waveform } from "./waveform"
import Example from "./examples/waveform"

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

  it("exposes progress state, 44px targets and a hovered-bar emphasis", () => {
    const { container } = render(<Waveform values={[0.2, 0.8, 0.5]} duration={100} defaultProgress={0.5} />)
    const bars = container.querySelector('[data-slot="waveform-bars"]')
    expect(bars?.getAttribute("data-progress")).toBe("0.500")
    expect(bars?.className).toContain("s02-fade-in")
    const play = screen.getByRole("button", { name: "Play waveform" })
    expect(play.className).toContain("min-h-11")
    expect(play.className).toContain("min-w-11")
    const bar = screen.getByRole("button", { name: "Seek to 1:40" })
    expect(bar.className).toContain("min-h-11")
    expect(bar.className).toContain("active:scale-[0.98]")
    fireEvent.mouseEnter(bar)
    expect(bar.querySelector("span")?.getAttribute("data-hovered")).toBe("true")
    expect(bar.querySelector("span")?.className).toContain("scale-y-110")
  })

  it("hands the living example over when a bar is seeked", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root).toBeTruthy()
    const bars = container.querySelectorAll('[data-slot="waveform-bar"]')
    fireEvent.click(bars[10])
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("toggles play state with the built-in button", () => {
    const onPlayingChange = vi.fn()
    render(<Waveform values={[0.5]} onPlayingChange={onPlayingChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Play waveform" }))
    expect(onPlayingChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Pause waveform" })).toBeTruthy()
  })
})
