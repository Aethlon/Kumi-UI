import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoiceInput } from "./voice-input"
import Example from "./examples/voice-input"

describe("voice-input", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="voice-input"]')).toBeTruthy()
  })

  it("pins the living example under reduced motion (jsdom stub)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
  })

  it("reveals the recording pill inline and hands the transcript over", () => {
    const onTranscript = vi.fn()
    const onToggle = vi.fn()
    const { container } = render(<VoiceInput onTranscript={onTranscript} onToggle={onToggle} />)
    const root = container.querySelector('[data-slot="voice-input"]')
    const panel = container.querySelector('[data-slot="voice-input-recording"]')
    expect(root?.getAttribute("data-state")).toBe("idle")
    expect(panel?.className).toContain("[grid-template-rows:0fr]")
    expect(panel?.getAttribute("aria-hidden")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Voice input" }))
    expect(onToggle).toHaveBeenCalledWith(true)
    expect(root?.getAttribute("data-state")).toBe("recording")
    expect(panel?.className).toContain("[grid-template-rows:1fr]")
    expect(panel?.getAttribute("aria-hidden")).toBe("false")
    expect(screen.getByRole("timer").getAttribute("aria-label")).toBe("Recording, 00:00")

    fireEvent.click(screen.getByRole("button", { name: "Use transcript" }))
    expect(onTranscript).toHaveBeenCalledWith("Summarize the relay logs from this morning.")
    expect(root?.getAttribute("data-state")).toBe("idle")
  })

  it("honours a controlled recording prop with a 44px mic target", () => {
    const { container } = render(<VoiceInput recording />)
    expect(container.querySelector('[data-slot="voice-input"]')?.getAttribute("data-state")).toBe("recording")
    expect(screen.getByRole("button", { name: "Stop recording" }).className).toContain("max-sm:min-h-11")
  })
})
