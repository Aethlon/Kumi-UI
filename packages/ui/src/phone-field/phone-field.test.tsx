import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PhoneField, formatPhoneNumber, validatePhoneNumber } from "./phone-field"

describe("PhoneField", () => {
  it("formats the national number and shows the readout", () => {
    const onValueChange = vi.fn()
    render(<PhoneField label="Mobile phone" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Mobile phone"), { target: { value: "4155552671" } })
    expect(onValueChange).toHaveBeenLastCalledWith({
      countryCode: "US",
      dialCode: "+1",
      number: "415 555 2671",
    })
    expect(screen.getByText(/\+1 415 555 2671/)).toBeTruthy()
  })

  it("switches the calling code from the prefix select", async () => {
    const onValueChange = vi.fn()
    render(<PhoneField label="Mobile phone" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("combobox", { name: "Country calling code" }))
    const option = await screen.findByRole("option", { name: /United Kingdom/ })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ countryCode: "GB", dialCode: "+44" }),
    )
  })

  it("pops the readout, marks validity, and holds 44px targets", () => {
    render(<PhoneField label="Mobile phone" />)
    const trigger = screen.getByRole("combobox", { name: "Country calling code" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    const input = screen.getByLabelText("Mobile phone") as HTMLInputElement
    expect(input.className).toContain("min-h-11")
    fireEvent.change(input, { target: { value: "4155552671" } })
    const readout = screen.getByText(/\+1 415 555 2671/).closest('[data-slot="phone-field-readout"]') as HTMLElement
    expect(readout).toBeTruthy()
    expect(readout.className).toContain("s02-pop-in")
  })

  it("flags too-short numbers after blur", () => {
    render(<PhoneField label="Mobile phone" />)
    const input = screen.getByLabelText("Mobile phone")
    fireEvent.change(input, { target: { value: "123" } })
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("7 to 15 digits")
  })

  it("formats and validates digit counts", () => {
    expect(formatPhoneNumber("4155552671")).toBe("415 555 2671")
    expect(validatePhoneNumber("415 555 2671")).toBe(true)
    expect(validatePhoneNumber("123")).toBe(false)
  })
})
