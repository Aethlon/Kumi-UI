import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickComposer } from "./quick-composer"
import Example from "./examples/quick-composer"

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

  it("reveals the listening line with a grid-rows tween and a brand dot", () => {
    const { container } = render(<QuickComposer />)
    const reveal = container.querySelector("[data-voice-reveal], [aria-hidden]")
    const closed = container.querySelector('[data-slot="quick-composer"] > div:last-child')
    expect(closed?.className).toContain("grid-rows-[0fr]")
    expect(closed?.className).toContain("opacity-0")
    expect(reveal).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Start voice input" }))
    expect(closed?.className).toContain("grid-rows-[1fr]")
    expect(closed?.className).toContain("opacity-100")
    expect(screen.getByText(/LISTENING/)).toBeTruthy()
    expect(container.querySelector(".bg-brand")).toBeTruthy()
  })

  it("gives icon controls 44px touch targets and press feedback on phones", () => {
    render(<QuickComposer onAttach={() => undefined} />)
    const mic = screen.getByRole("button", { name: "Start voice input" })
    expect(mic.className).toContain("max-sm:min-h-11")
    expect(mic.className).toContain("active:scale-[0.98]")
    expect(screen.getByRole("button", { name: "Attach a file" }).className).toContain("max-sm:min-w-11")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    const field = screen.getByLabelText("Quick message")
    fireEvent.pointerDown(field)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
    fireEvent.change(field, { target: { value: "typed by hand" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText("typed by hand")).toBeTruthy()
  })
})
