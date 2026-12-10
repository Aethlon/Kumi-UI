import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoiceComposer } from "./voice-composer"
import Example from "./examples/voice-composer"

describe("VoiceComposer", () => {
  it("starts idle with a static muted waveform", () => {
    const { container } = render(<VoiceComposer />)
    expect(screen.getByRole("button", { name: "Start voice input" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText(/MIC IDLE/)).toBeTruthy()
    expect(container.querySelector('[data-slot="voice-composer"]')?.getAttribute("data-state")).toBe("idle")
  })

  it("toggles recording, reports elapsed and submits text", () => {
    const onRecordingChange = vi.fn()
    const onSubmit = vi.fn()
    render(<VoiceComposer onRecordingChange={onRecordingChange} onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole("button", { name: "Start voice input" }))
    expect(screen.getByRole("button", { name: "Stop voice input" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/RECORDING 00:00/)).toBeTruthy()
    expect(onRecordingChange).toHaveBeenCalledWith(true, 0)
    fireEvent.click(screen.getByRole("button", { name: "Stop voice input" }))
    expect(onRecordingChange).toHaveBeenCalledWith(false, 0)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "dictated update" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("dictated update")
  })

  it("honours a controlled recording prop and keeps the toggle in sync", () => {
    const onRecordingChange = vi.fn()
    const { container } = render(<VoiceComposer recording onRecordingChange={onRecordingChange} />)
    const root = container.querySelector('[data-slot="voice-composer"]')
    expect(root?.getAttribute("data-state")).toBe("recording")
    const firstBar = container.querySelector("[data-recording] span")
    expect(firstBar?.className).toContain("bg-rx-rose")
    expect(screen.getByRole("button", { name: "Stop voice input" }).className).toContain("max-sm:min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Stop voice input" }))
    expect(onRecordingChange).toHaveBeenCalledWith(false, 0)
  })

  it("pins the living example under reduced motion (jsdom stub)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
  })
})
