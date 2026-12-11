import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VoiceCard } from "./voice-card"
import { voiceCardVariants } from "./voice-card.variants"
import Example from "./examples/voice-card"

afterEach(cleanup)

describe("VoiceCard", () => {
  it("renders name, badges, sample-rate meta and avatar initials", () => {
    const { container } = render(
      <VoiceCard
        name="Aria Lane"
        language="English · US"
        voiceStyle="Warm narrator"
        sampleRate={44100}
        previewDuration="00:12"
      />,
    )

    expect(screen.getByText("Aria Lane")).toBeTruthy()
    expect(screen.getByText("English · US")).toBeTruthy()
    expect(screen.getByText("Warm narrator")).toBeTruthy()
    expect(screen.getByText("44.1 KHZ · 00:12 PREVIEW")).toBeTruthy()
    expect(screen.getByText("AL")).toBeTruthy()
    expect(container.querySelector('[data-slot="voice-card"]')).toBeTruthy()
  })

  it("toggles the speaking preview state from the preview button", () => {
    const { container } = render(<VoiceCard name="Aria Lane" sampleRate={48000} />)
    const root = container.querySelector('[data-slot="voice-card"]') as HTMLElement
    const preview = screen.getByRole("button", { name: "Play preview of Aria Lane" })

    expect(preview.getAttribute("aria-pressed")).toBe("false")
    expect(root.getAttribute("data-playing")).toBeNull()
    expect(screen.getByText("Preview paused for Aria Lane")).toBeTruthy()

    fireEvent.click(preview)

    const pause = screen.getByRole("button", { name: "Pause preview of Aria Lane" })
    expect(pause.getAttribute("aria-pressed")).toBe("true")
    expect(root.getAttribute("data-playing")).toBe("true")
    expect(screen.getByText("Playing preview of Aria Lane")).toBeTruthy()

    fireEvent.click(pause)

    expect(screen.getByRole("button", { name: "Play preview of Aria Lane" }).getAttribute("aria-pressed")).toBe(
      "false",
    )
    expect(root.getAttribute("data-playing")).toBeNull()
  })

  it("toggles the selected state and brand ring from the select button", () => {
    const { container } = render(<VoiceCard name="Aria Lane" />)
    const root = container.querySelector('[data-slot="voice-card"]') as HTMLElement
    const select = screen.getByRole("button", { name: "Select Aria Lane" })

    expect(select.getAttribute("aria-pressed")).toBe("false")
    expect(root.getAttribute("data-selected")).toBeNull()
    expect(root.className).not.toContain("ring-brand")

    fireEvent.click(select)

    const selected = screen.getByRole("button", { name: "Aria Lane selected" })
    expect(selected.getAttribute("aria-pressed")).toBe("true")
    expect(selected.textContent).toContain("Selected")
    expect(root.getAttribute("data-selected")).toBe("true")
    expect(root.className).toContain("ring-brand")

    fireEvent.click(selected)

    expect(screen.getByRole("button", { name: "Select Aria Lane" }).getAttribute("aria-pressed")).toBe("false")
    expect(root.getAttribute("data-selected")).toBeNull()
  })

  it("fires callbacks with the next value in controlled mode", () => {
    const onSelectionChange = vi.fn()
    const onPreviewToggle = vi.fn()
    const { container } = render(
      <VoiceCard
        name="Aria Lane"
        selected={false}
        playing={false}
        onSelectionChange={onSelectionChange}
        onPreviewToggle={onPreviewToggle}
      />,
    )
    const root = container.querySelector('[data-slot="voice-card"]') as HTMLElement

    fireEvent.click(screen.getByRole("button", { name: "Select Aria Lane" }))
    fireEvent.click(screen.getByRole("button", { name: "Play preview of Aria Lane" }))

    expect(onSelectionChange).toHaveBeenCalledWith(true)
    expect(onPreviewToggle).toHaveBeenCalledWith(true)
    // Controlled props win: state only moves when the parent re-renders.
    expect(root.getAttribute("data-selected")).toBeNull()
    expect(root.getAttribute("data-playing")).toBeNull()
  })

  it("blocks preview and select while disabled", () => {
    const onSelectionChange = vi.fn()
    const onPreviewToggle = vi.fn()
    render(
      <VoiceCard name="Aria Lane" disabled onSelectionChange={onSelectionChange} onPreviewToggle={onPreviewToggle} />,
    )

    const preview = screen.getByRole("button", { name: "Play preview of Aria Lane" }) as HTMLButtonElement
    const select = screen.getByRole("button", { name: "Select Aria Lane" }) as HTMLButtonElement
    expect(preview.disabled).toBe(true)
    expect(select.disabled).toBe(true)

    fireEvent.click(preview)
    fireEvent.click(select)

    expect(onPreviewToggle).not.toHaveBeenCalled()
    expect(onSelectionChange).not.toHaveBeenCalled()
  })

  it("gives preview and select actions 44px touch targets on touch screens", () => {
    render(<VoiceCard name="Aria Lane" />)

    expect(screen.getByRole("button", { name: "Play preview of Aria Lane" }).className).toContain(
      "min-h-11",
    )
    expect(screen.getByRole("button", { name: "Select Aria Lane" }).className).toContain(
      "min-h-11",
    )
  })

  it("renders the example in the reduced-motion static state and hands over on press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/SELECTED \/ ARIA LANE/)).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")

    fireEvent.click(screen.getByRole("button", { name: "Select Kenji Sato" }))
    expect(screen.getByText(/SELECTED \/ KENJI SATO/)).toBeTruthy()
  })

  it("voiceCardVariants({ selected: true }) adds the brand ring", () => {
    expect(voiceCardVariants({ selected: true })).toContain("ring-brand")
    expect(voiceCardVariants({ selected: true })).toContain("border-brand/70")
    expect(voiceCardVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})
