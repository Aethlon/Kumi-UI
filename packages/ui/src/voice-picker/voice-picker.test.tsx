import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VoicePicker } from "./voice-picker"
import type { VoicePickerVoice } from "./voice-picker.types"
import { voicePickerRowVariants } from "./voice-picker.variants"
import Example from "./examples/voice-picker"

const VOICES: VoicePickerVoice[] = [
  {
    id: "aria",
    name: "Aria",
    language: "en-US",
    languageLabel: "English (US)",
    gender: "Female",
    style: "Warm",
  },
  {
    id: "kenji",
    name: "Kenji",
    language: "ja-JP",
    languageLabel: "Japanese (Japan)",
    gender: "Male",
    tags: ["Calm"],
  },
  {
    id: "lucia",
    name: "Lucia",
    language: "es-ES",
    languageLabel: "Spanish (Spain)",
    gender: "Female",
    style: "Bright",
  },
]

describe("VoicePicker", () => {
  it("renders voices with language codes and gender/style badges", () => {
    const { container } = render(<VoicePicker voices={VOICES} />)

    expect(container.querySelector('[data-slot="voice-picker"]')).toBeTruthy()
    expect(screen.getByText("Aria")).toBeTruthy()
    expect(screen.getByText("en-US")).toBeTruthy()
    expect(screen.getByText("ja-JP")).toBeTruthy()
    expect(screen.getAllByText("Female").length).toBeGreaterThan(0)
    expect(screen.getByText("Warm")).toBeTruthy()
    expect(screen.getByText("Calm")).toBeTruthy()
    expect(screen.getAllByRole("radio")).toHaveLength(3)
    // First voice is selected by default.
    expect(screen.getByText(/SELECTED \/ ARIA/)).toBeTruthy()
  })

  it("filters voices from the search field", () => {
    render(<VoicePicker voices={VOICES} />)

    fireEvent.change(screen.getByLabelText("Search voices"), {
      target: { value: "kenji" },
    })

    expect(screen.queryByText("Aria")).toBeNull()
    expect(screen.getByText("Kenji")).toBeTruthy()
    expect(screen.queryByText("Lucia")).toBeNull()

    fireEvent.change(screen.getByLabelText("Search voices"), {
      target: { value: "female warm" },
    })
    expect(screen.getByText("Aria")).toBeTruthy()
    expect(screen.queryByText("Kenji")).toBeNull()

    fireEvent.change(screen.getByLabelText("Search voices"), {
      target: { value: "no-such-voice" },
    })
    expect(screen.getByText("No voices match your search.")).toBeTruthy()
  })

  it("selects a voice via radio and reports the change", () => {
    const onValueChange = vi.fn()
    render(
      <VoicePicker
        voices={VOICES}
        value="aria"
        onValueChange={onValueChange}
      />,
    )

    fireEvent.click(screen.getByRole("radio", { name: /Lucia/ }))

    expect(onValueChange).toHaveBeenCalledWith("lucia")
  })

  it("selects a voice uncontrolled and updates the readout", () => {
    render(<VoicePicker voices={VOICES} defaultValue="aria" />)

    fireEvent.click(screen.getByRole("radio", { name: /Kenji/ }))

    expect(screen.getByText(/SELECTED \/ KENJI/)).toBeTruthy()
  })

  it("toggles the speaking preview state for a voice", () => {
    const onPreviewChange = vi.fn()
    const { container } = render(
      <VoicePicker voices={VOICES} onPreviewChange={onPreviewChange} />,
    )

    const preview = screen.getByRole("button", { name: "Preview Kenji" })
    fireEvent.click(preview)

    expect(onPreviewChange).toHaveBeenCalledWith("kenji")
    expect(
      screen.getByRole("button", { name: "Stop preview Kenji" }),
    ).toBeTruthy()
    expect(
      container.querySelector('[data-slot="voice-picker-speaking-bars"]'),
    ).toBeTruthy()

    fireEvent.click(
      screen.getByRole("button", { name: "Stop preview Kenji" }),
    )
    expect(onPreviewChange).toHaveBeenLastCalledWith(null)
    expect(
      container.querySelector('[data-slot="voice-picker-speaking-bars"]'),
    ).toBeNull()
  })

  it("keeps rows and the preview button at 44px touch targets", () => {
    render(<VoicePicker voices={VOICES} />)

    expect(voicePickerRowVariants({ selected: false, size: "md" })).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Preview Kenji" }).className).toContain(
      "min-h-11",
    )
    expect(screen.getByLabelText("Search voices").className).toContain("min-h-11")
  })

  it("renders the example in the reduced-motion static state and hands over on press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getAllByText(/SELECTED \/ ARIA/).length).toBeGreaterThan(0)

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders the empty state when there are no voices", () => {
    render(<VoicePicker voices={[]} />)
    expect(screen.getByText("No voices available.")).toBeTruthy()
  })
})
