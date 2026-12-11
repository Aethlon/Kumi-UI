import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { QuantityStepper } from "./quantity-stepper"

afterEach(cleanup)

describe("QuantityStepper", () => {
  it("increments and decrements with the buttons", () => {
    const onValueChange = vi.fn()
    render(<QuantityStepper label="Seats" defaultValue={2} min={1} max={5} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }))
    expect(onValueChange).toHaveBeenCalledWith(3)
    expect((screen.getByLabelText("Seats") as HTMLInputElement).value).toBe("3")
    fireEvent.click(screen.getByRole("button", { name: "Decrease quantity" }))
    expect(onValueChange).toHaveBeenLastCalledWith(2)
  })

  it("disables decrease at min and increase at max", () => {
    render(<QuantityStepper label="Seats" defaultValue={1} min={1} max={2} />)
    expect((screen.getByRole("button", { name: "Decrease quantity" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }))
    expect((screen.getByRole("button", { name: "Increase quantity" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("carries 44px coarse targets, press feedback and a focus-within border", () => {
    const { container } = render(<QuantityStepper label="Seats" defaultValue={2} min={1} max={5} />)
    const input = screen.getByLabelText("Seats") as HTMLInputElement
    expect(input.className).toContain("min-h-11")
    expect(input.className).toContain("pointer-coarse:min-h-11")
    const increase = screen.getByRole("button", { name: "Increase quantity" })
    expect(increase.className).toContain("pointer-coarse:min-h-11")
    expect(increase.className).toContain("active:scale-[0.95]")
    const shell = container.querySelector('[data-slot="quantity-stepper"]')
    expect(shell?.getAttribute("data-value")).toBe("2")
    expect((shell?.querySelector("div:last-child") ?? shell)?.className).toContain("focus-within:border-ring")
    fireEvent.click(increase)
    expect(shell?.getAttribute("data-value")).toBe("3")
  })

  it("accepts typed values and clamps them to max", () => {
    const onValueChange = vi.fn()
    render(<QuantityStepper label="Seats" defaultValue={1} min={0} max={10} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Seats"), { target: { value: "42" } })
    expect(onValueChange).toHaveBeenCalledWith(10)
    expect((screen.getByLabelText("Seats") as HTMLInputElement).value).toBe("10")
  })
})
