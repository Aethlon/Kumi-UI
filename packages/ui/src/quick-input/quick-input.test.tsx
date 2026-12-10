import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickInput } from "./quick-input"
import Example from "./examples/quick-input"

describe("quick-input", () => {
  it("renders the example fields", () => {
    render(<Example />)
    expect(screen.getAllByLabelText("Quick message")).toHaveLength(2)
  })

  it("sends on Enter, clears, and disables the arrow when empty", () => {
    const onSend = vi.fn()
    render(<QuickInput onSend={onSend} />)
    const field = screen.getByLabelText("Quick message")
    const arrow = screen.getByRole("button", { name: "Send quick message" })
    expect((arrow as HTMLButtonElement).disabled).toBe(true)

    fireEvent.change(field, { target: { value: "On my way" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSend).toHaveBeenCalledWith("On my way")
    expect((field as HTMLInputElement).value).toBe("")
  })

  it("sends via the arrow button", () => {
    const onSend = vi.fn()
    render(<QuickInput onSend={onSend} />)
    fireEvent.change(screen.getByLabelText("Quick message"), { target: { value: "Hi" } })
    fireEvent.click(screen.getByRole("button", { name: "Send quick message" }))
    expect(onSend).toHaveBeenCalledWith("Hi")
  })

  it("tweens the ready arrow with brand ink, press feedback and 44px targets", () => {
    const { container } = render(<QuickInput onSend={() => undefined} />)
    const arrow = screen.getByRole("button", { name: "Send quick message" })
    expect(container.querySelector('[data-slot="quick-input"]')?.getAttribute("data-ready")).toBeNull()
    expect(arrow.className).toContain("opacity-40")
    fireEvent.change(screen.getByLabelText("Quick message"), { target: { value: "Ready" } })
    expect(container.querySelector('[data-slot="quick-input"]')?.getAttribute("data-ready")).toBe("true")
    expect(arrow.className).toContain("text-brand")
    expect(arrow.className).toContain("active:scale-[0.98]")
    expect(arrow.className).toContain("max-sm:min-h-11")
    expect(arrow.className).toContain("motion-reduce:transition-none")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    const field = screen.getAllByLabelText("Quick message")[0]
    fireEvent.pointerDown(field)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
    fireEvent.change(field, { target: { value: "typed by hand" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(screen.getByText(/sent · typed by hand/)).toBeTruthy()
  })
})
