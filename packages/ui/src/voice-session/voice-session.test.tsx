import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoiceSession } from "./voice-session"
import Example from "./examples/voice-session"

const TRANSCRIPT = [
  { speaker: "user" as const, text: "First line", time: "00:01" },
  { speaker: "agent" as const, text: "Second line", time: "00:05" },
  { speaker: "user" as const, text: "Third line", time: "00:09" },
  { speaker: "agent" as const, text: "Fourth line", time: "00:13" },
  { speaker: "user" as const, text: "Fifth line", time: "00:17" },
]

describe("VoiceSession", () => {
  it("ends the call, prints Ended, and disables the end button", () => {
    const onEnd = vi.fn()
    const { container } = render(
      <VoiceSession transcript={TRANSCRIPT} latency={{ asr: 84, llm: 212, tts: 96 }} onEnd={onEnd} />,
    )

    expect(screen.getByText("Live")).toBeTruthy()
    const end = screen.getByRole("button", { name: /End call/ }) as HTMLButtonElement
    expect(end.className).toContain("min-h-11")

    fireEvent.click(end)

    expect(onEnd).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Ended")).toBeTruthy()
    expect(end.disabled).toBe(true)
    expect(container.querySelector('[data-slot="voice-session"]')).toBeTruthy()
  })

  it("caps transcript entrance stagger within 300ms total", () => {
    const { container } = render(<VoiceSession transcript={TRANSCRIPT} />)
    const items = container.querySelectorAll('[aria-label="Transcript"] > li')

    expect(items).toHaveLength(5)
    for (const item of items) {
      const delay = Number((item as HTMLElement).style.animationDelay.replace("ms", ""))
      expect(delay).toBeLessThanOrEqual(240)
    }
  })

  it("renders its canonical example in the reduced-motion static state", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getAllByText(/Summarize the relay logs/).length).toBeGreaterThan(0)

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps aria references resolvable in the example", () => {
    const { container } = render(<Example />)
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(document.getElementById(id), `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
