import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoiceWaveformInput } from "./voice-waveform-input"
import Example from "./examples/voice-waveform-input"

describe("voice-waveform-input", () => {
  it("renders the example idle with bars", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: "Start recording" })).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="voice-bar"]').length).toBe(28)
  })

  it("toggles recording, reports stop, and stays still under reduced motion (jsdom stub)", () => {
    const onStop = vi.fn()
    const onRecordingChange = vi.fn()
    const { container } = render(
      <VoiceWaveformInput bars={8} onStop={onStop} onRecordingChange={onRecordingChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Start recording" }))
    expect(onRecordingChange).toHaveBeenCalledWith(true)
    expect(screen.getByText("Recording…")).toBeTruthy()
    // jsdom setup stub reports prefers-reduced-motion → no pulse animation class.
    expect(container.querySelector(".animate-pulse")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Stop recording" }))
    expect(onRecordingChange).toHaveBeenCalledWith(false)
    expect(onStop).toHaveBeenCalledWith(expect.any(Number))
    expect(screen.getByText("Voice input")).toBeTruthy()
  })

  it("honours a controlled recording prop", () => {
    render(<VoiceWaveformInput recording bars={4} />)
    expect(screen.getByText("Recording…")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Stop recording" })).toBeTruthy()
  })
})
