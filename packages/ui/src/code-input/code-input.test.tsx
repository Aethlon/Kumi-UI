import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeInput } from "./code-input"

describe("CodeInput", () => {
  it("renders a labelled monospace code input with a copy button", () => {
    render(<CodeInput label="Promo code" defaultValue="KUMI-1" />)
    const input = screen.getByLabelText(/Promo code/) as HTMLInputElement
    expect(input.className).toContain("font-dotmatrix")
    expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy()
  })

  it("validates against the pattern after blur", () => {
    render(<CodeInput label="Promo code" pattern="^[A-Z0-9-]+$" />)
    const input = screen.getByLabelText(/Promo code/)
    fireEvent.change(input, { target: { value: "lower case" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("expected format")
  })

  it("copies the current value on demand", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const onCopy = vi.fn()
    render(<CodeInput label="Promo code" defaultValue="KUMI-1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(writeText).toHaveBeenCalledWith("KUMI-1")
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(onCopy).toHaveBeenCalled()
  })
})
