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
})
