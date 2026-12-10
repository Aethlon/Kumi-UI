import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickBar } from "./quick-bar"
import Example from "./examples/quick-bar"

describe("quick-bar", () => {
  it("renders the example with attach and mic", () => {
    render(<Example />)
    expect(screen.getByLabelText("Message")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Attach a file" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Start voice input" })).toBeTruthy()
  })

  it("sends on Enter and clears", () => {
    const onSend = vi.fn()
    render(<QuickBar onSend={onSend} />)
    const field = screen.getByLabelText("Message")
    fireEvent.change(field, { target: { value: "Ship it" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSend).toHaveBeenCalledWith("Ship it")
    expect((field as HTMLInputElement).value).toBe("")
  })

  it("toggles mic and hides it when no handler is passed", () => {
    const onMicToggle = vi.fn()
    const { container, rerender } = render(<QuickBar onMicToggle={onMicToggle} />)
    fireEvent.click(screen.getByRole("button", { name: "Start voice input" }))
    expect(onMicToggle).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Stop voice input" })).toBeTruthy()
    expect(container.querySelector('[data-slot="quick-bar"]')?.getAttribute("data-recording")).toBe("true")
    expect(screen.getByText("Recording")).toBeTruthy()

    rerender(<QuickBar />)
    expect(screen.queryByRole("button", { name: /voice input/ })).toBeNull()
  })

  it("fires attach", () => {
    const onAttach = vi.fn()
    render(<QuickBar onAttach={onAttach} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
  })
})
