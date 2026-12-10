import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PostcodeInput, formatPostcode, validatePostcode } from "./postcode-input"

describe("PostcodeInput", () => {
  it("accepts a US ZIP and shows the validity readout", () => {
    const onValueChange = vi.fn()
    render(<PostcodeInput label="ZIP code" country="US" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("ZIP code"), { target: { value: "94105" } })
    expect(onValueChange).toHaveBeenLastCalledWith("94105")
    expect(screen.getByText(/US · VALID/)).toBeTruthy()
  })

  it("formats UK postcodes with a space before the inward code", () => {
    render(<PostcodeInput label="Postcode" country="UK" />)
    const input = screen.getByLabelText("Postcode") as HTMLInputElement
    fireEvent.change(input, { target: { value: "sw1a1aa" } })
    expect(input.value).toBe("SW1A 1AA")
  })

  it("flags an invalid IN PIN after blur", () => {
    render(<PostcodeInput label="PIN code" country="IN" />)
    const input = screen.getByLabelText("PIN code")
    fireEvent.change(input, { target: { value: "123" } })
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("6-digit PIN")
    expect(input.getAttribute("aria-invalid")).toBe("true")
  })

  it("validates and formats each pattern", () => {
    expect(validatePostcode("94105-1234", "US")).toBe(true)
    expect(validatePostcode("9410", "US")).toBe(false)
    expect(validatePostcode("SW1A 1AA", "UK")).toBe(true)
    expect(validatePostcode("110001", "IN")).toBe(true)
    expect(formatPostcode("941051234", "US")).toBe("94105-1234")
    expect(formatPostcode("1100019", "IN")).toBe("110001")
  })
})
