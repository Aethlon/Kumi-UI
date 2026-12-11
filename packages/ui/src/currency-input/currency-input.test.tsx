import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CurrencyInput } from "./currency-input"

describe("CurrencyInput", () => {
  it("renders a labelled decimal input", () => {
    render(<CurrencyInput label="Budget" />)
    const input = screen.getByLabelText(/Budget/) as HTMLInputElement
    expect(input.inputMode).toBe("decimal")
    expect(input.className).toContain("font-dotmatrix")
  })

  it("formats on blur and commits the numeric value", () => {
    const onValueChange = vi.fn()
    render(<CurrencyInput label="Budget" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Budget/) as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "1234.5" } })
    fireEvent.blur(input)
    expect(onValueChange).toHaveBeenCalledWith(1234.5)
    expect(input.value).toContain("1,234.50")
  })

  it("validates max after blur", () => {
    render(<CurrencyInput label="Budget" max={100} />)
    const input = screen.getByLabelText(/Budget/)
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "250" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("Maximum is")
  })

  it("shows the raw number while editing", () => {
    render(<CurrencyInput label="Budget" defaultValue={1234.5} />)
    const input = screen.getByLabelText(/Budget/) as HTMLInputElement
    fireEvent.focus(input)
    expect(input.value).toBe("1234.5")
  })

  it("stages the hint reveal, keeps a 44px group, and names the valid state in text", () => {
    const { container } = render(<CurrencyInput label="Budget" defaultValue={42} hint="Formatted on blur." />)
    const message = container.querySelector('[data-slot="currency-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    expect(container.innerHTML).toContain("min-h-11")
    expect(screen.getByText("Valid amount")).toBeTruthy()
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
  })

  it("collapses the message region with neither hint nor shown error", () => {
    const { container } = render(<CurrencyInput label="Budget" />)
    const message = container.querySelector('[data-slot="currency-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBeNull()
    expect(message.className).toContain("[grid-template-rows:0fr]")
  })
})
