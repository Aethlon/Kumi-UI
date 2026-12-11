import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AddressInput, isCompleteAddress, isValidAddressPostcode } from "./address-input"

describe("AddressInput", () => {
  it("reports each field edit in the grid", () => {
    const onValueChange = vi.fn()
    render(<AddressInput label="Delivery address" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Street address"), { target: { value: "14 Camden Yard" } })
    fireEvent.change(screen.getByLabelText("City"), { target: { value: "London" } })
    fireEvent.change(screen.getByLabelText("Postcode"), { target: { value: "NW1 8QU" } })
    expect(onValueChange).toHaveBeenLastCalledWith({
      street: "14 Camden Yard",
      city: "London",
      region: "",
      postcode: "NW1 8QU",
    })
    expect(screen.getByText(/NW1 8QU/)).toBeTruthy()
  })

  it("flags an implausible postcode after blur", () => {
    render(<AddressInput label="Delivery address" />)
    const postcode = screen.getByLabelText("Postcode")
    fireEvent.change(postcode, { target: { value: "a" } })
    fireEvent.blur(postcode)
    expect(screen.getByRole("alert").textContent).toContain("valid postcode")
    expect(postcode.getAttribute("aria-invalid")).toBe("true")
  })

  it("validates postcodes and completeness", () => {
    expect(isValidAddressPostcode("78701")).toBe(true)
    expect(isValidAddressPostcode("NW1 8QU")).toBe(true)
    expect(isValidAddressPostcode("a")).toBe(false)
    expect(isCompleteAddress({ street: "1 Main", city: "Austin", region: "", postcode: "78701" })).toBe(true)
    expect(isCompleteAddress({ street: "", city: "Austin", region: "", postcode: "78701" })).toBe(false)
  })

  it("stages the complete readout with a printed word and emerald dot", () => {
    const { container } = render(
      <AddressInput
        label="Delivery address"
        defaultValue={{ street: "14 Camden Yard", city: "London", region: "", postcode: "NW1 8QU" }}
      />,
    )
    const readout = container.querySelector('[data-slot="address-input-readout"]') as HTMLElement
    expect(readout.className).toContain("s02-pop-in")
    expect(readout.className).toContain("motion-reduce:animate-none")
    expect(readout.textContent).toContain("COMPLETE /")
    expect(readout.querySelector(".bg-rx-emerald")).toBeTruthy()
    // Touch targets reach 44px on small screens.
    const grid = container.querySelector('[data-slot="address-input"] div') as HTMLElement
    expect(grid.className).toContain("max-sm:[&_input]:min-h-11")
  })

  it("stages the postcode error in on mount", () => {
    render(<AddressInput label="Delivery address" />)
    const postcode = screen.getByLabelText("Postcode")
    fireEvent.change(postcode, { target: { value: "a" } })
    fireEvent.blur(postcode)
    const alert = screen.getByRole("alert")
    expect(alert.className).toContain("s02-pop-in")
    expect(alert.querySelector(".bg-destructive")).toBeTruthy()
  })
})
