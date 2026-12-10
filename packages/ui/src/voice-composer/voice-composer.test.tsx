import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoiceComposer } from "./voice-composer"

describe("VoiceComposer", () => {
  it("starts idle with a static muted waveform", () => {
    render(<VoiceComposer />)
    expect(screen.getByRole("button", { name: "Start voice input" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText(/MIC IDLE/)).toBeTruthy()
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
})
