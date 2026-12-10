import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TelInput } from "./tel-input"

describe("TelInput", () => {
  it("renders a labelled tel input", () => {
    render(<TelInput label="Phone" />)
    const input = screen.getByLabelText(/Phone/) as HTMLInputElement
    expect(input.type).toBe("tel")
    expect(input.inputMode).toBe("tel")
  })

  it("rejects letters after blur", () => {
    render(<TelInput label="Phone" />)
    const input = screen.getByLabelText(/Phone/)
    fireEvent.change(input, { target: { value: "call-me" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("letters")
  })

  it("accepts a formatted international number", () => {
    const onValueChange = vi.fn()
    render(<TelInput label="Phone" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Phone/)
    fireEvent.change(input, { target: { value: "+1 555 000 1234" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("+1 555 000 1234")
  })
})
