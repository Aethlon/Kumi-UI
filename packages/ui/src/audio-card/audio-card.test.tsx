import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AudioCard } from "./audio-card"
import { AudioCardExample } from "./examples/audio-card"

const WAVEFORM = [0.3, 0.8, 0.5, 0.9, 0.4, 0.7, 0.6, 0.85, 0.45, 0.65]

function currentTime(container: HTMLElement): string | null {
  return container.querySelector('[data-slot="audio-card-current-time"]')?.textContent ?? null
}

afterEach(() => {
  vi.useRealTimers()
})

describe("AudioCard", () => {
  it("renders title, kind badge, waveform bars and dotmatrix times", () => {
    const { container } = render(
      <AudioCard title="Standup recap" kind="Voice note" waveform={WAVEFORM} duration={96} />
    )

    expect(screen.getByText("Standup recap")).toBeTruthy()
    expect(screen.getByText("Voice note")).toBeTruthy()
    expect(container.querySelector('[data-slot="audio-card"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-bar-index]").length).toBe(WAVEFORM.length)
    expect(currentTime(container)).toBe("0:00")
    expect(
      container.querySelector('[data-slot="audio-card-duration"]')?.textContent
    ).toBe("1:36")
    expect(screen.getByRole("slider")).toBeTruthy()
  })

  it("toggles play/pause and advances the cursor and time while playing", () => {
    vi.useFakeTimers()
    const { container } = render(
      <AudioCard title="Standup recap" waveform={WAVEFORM} duration={96} />
    )

    const playButton = screen.getByRole("button", { name: /Play Standup recap/ })
    fireEvent.click(playButton)

    expect(screen.getByRole("button", { name: /Pause Standup recap/ })).toBeTruthy()
    expect(currentTime(container)).toBe("0:00")

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(currentTime(container)).toBe("0:01")
    expect(container.querySelector('[data-slot="audio-card-waveform"]')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Pause Standup recap/ }))
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(currentTime(container)).toBe("0:01")
    expect(screen.getByRole("button", { name: /Play Standup recap/ })).toBeTruthy()
  })

  it("seeks when a waveform bar is clicked", () => {
    const { container } = render(
      <AudioCard title="Track" waveform={WAVEFORM} duration={100} />
    )

    const bar = container.querySelector('[data-bar-index="7"]')
    expect(bar).toBeTruthy()
    fireEvent.click(bar as Element)

    // Bar 7 of 10 -> 75% of 100s.
    expect(currentTime(container)).toBe("1:15")
    expect(
      container.querySelector('[data-slot="audio-card-waveform"]')?.getAttribute("aria-valuenow")
    ).toBe("75")
  })

  it("seeks with the keyboard on the waveform slider", () => {
    const onSeek = vi.fn()
    const { container } = render(
      <AudioCard title="Track" waveform={WAVEFORM} duration={100} onSeek={onSeek} />
    )

    const slider = screen.getByRole("slider")
    fireEvent.keyDown(slider, { key: "ArrowRight" })
    expect(currentTime(container)).toBe("0:05")

    fireEvent.keyDown(slider, { key: "ArrowLeft", shiftKey: true })
    expect(currentTime(container)).toBe("0:04")

    fireEvent.keyDown(slider, { key: "End" })
    expect(currentTime(container)).toBe("1:40")
    expect(onSeek).toHaveBeenLastCalledWith(100)
  })

  it("disables play and seeking when disabled", () => {
    render(<AudioCard title="Archived" waveform={WAVEFORM} duration={60} disabled />)

    expect(screen.getByRole("button", { name: /Play Archived/ }).hasAttribute("disabled")).toBe(
      true
    )
    expect(screen.getByRole("slider").getAttribute("aria-disabled")).toBe("true")
  })

  it("prints the Playing word with the emerald live dot while playing", () => {
    render(<AudioCard title="Standup recap" waveform={WAVEFORM} duration={96} />)
    expect(screen.getByText("Ready")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Play Standup recap/ }))
    expect(screen.getByText("Playing")).toBeTruthy()
    const waveform = document.querySelector('[data-slot="audio-card-waveform"]') as HTMLElement
    expect(waveform.className).toContain("min-h-11")
    expect(waveform.className).toContain("s02-list-in")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<AudioCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders the interactive example", () => {
    const { container } = render(<AudioCardExample />)
    expect(container.querySelectorAll('[data-slot="audio-card"]').length).toBe(3)
    expect(screen.getAllByText("1:36").length).toBeGreaterThan(0)
  })
})
