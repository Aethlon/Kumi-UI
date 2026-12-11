import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AudioWaveform } from "./audio-waveform"
import Example from "./examples/audio-waveform"

describe("audio-waveform", () => {
  it("renders the canonical example with a playing waveform", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="audio-waveform"]')).toBeTruthy()
    expect(screen.getByText(/PLAYING · LIVE PREVIEW/)).toBeTruthy()
  })

  it("names the playing state in its label and marks data-playing", () => {
    const { container, rerender } = render(
      <AudioWaveform playing label="Voice note" data={[0.4, 0.8, 0.6]} />,
    )
    const root = container.querySelector('[data-slot="audio-waveform"]') as HTMLElement
    expect(root.getAttribute("role")).toBe("img")
    expect(root.getAttribute("aria-label")).toBe("Voice note, playing")
    expect(root.getAttribute("data-playing")).toBe("true")
    expect(root.className).toContain("s02-pop-in")

    rerender(<AudioWaveform label="Voice note" data={[0.4, 0.8, 0.6]} />)
    expect(root.getAttribute("aria-label")).toBe("Voice note, paused")
    expect(root.getAttribute("data-playing")).toBeNull()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
