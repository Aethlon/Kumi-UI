import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickComposer } from "./quick-composer"

describe("QuickComposer", () => {
  it("renders a single labelled row with no footer chrome", () => {
    const { container } = render(<QuickComposer />)
    expect(container.querySelector('[data-slot="quick-composer"]')).toBeTruthy()
    expect(screen.getByLabelText("Quick message")).toBeTruthy()
  })

  it("submits on Send and toggles voice input", () => {
    const onSubmit = vi.fn()
    const onVoiceToggle = vi.fn()
    render(<QuickComposer onSubmit={onSubmit} onVoiceToggle={onVoiceToggle} />)
    fireEvent.click(screen.getByRole("button", { name: "Start voice input" }))
    expect(screen.getByRole("button", { name: "Stop voice input" }).getAttribute("aria-pressed")).toBe("true")
    expect(onVoiceToggle).toHaveBeenCalledWith(true)
    fireEvent.change(screen.getByLabelText("Quick message"), { target: { value: "on my way" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("on my way")
  })
})
