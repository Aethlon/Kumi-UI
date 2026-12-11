import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VariantCard } from "./variant-card"
import { variantCardVariants } from "./variant-card.variants"
import Example from "./examples/variant-card"

describe("VariantCard", () => {
  it("steps the weight and reports changes", () => {
    const onWeightChange = vi.fn()
    render(<VariantCard name="Variant B" defaultWeight={30} onWeightChange={onWeightChange} />)
    expect(screen.getByText("30% WEIGHT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Increase Variant B weight by 5" }))
    expect(onWeightChange).toHaveBeenCalledWith(35)
    expect(screen.getByText("35% WEIGHT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Decrease Variant B weight by 5" }))
    expect(screen.getByText("30% WEIGHT")).toBeTruthy()
  })

  it("clamps at 100 and toggles selection", () => {
    const onSelect = vi.fn()
    render(<VariantCard name="Variant B" weight={100} selected onSelect={onSelect} />)
    expect(screen.getByRole("button", { name: "Increase Variant B weight by 5" }).hasAttribute("disabled")).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Selected" }))
    expect(onSelect).toHaveBeenCalledWith(false)
    expect(variantCardVariants({ variant: "selected" })).toContain("border-brand/60")
  })

  it("exposes selected state, tweened bar and 44px steppers", () => {
    const { container, rerender } = render(<VariantCard name="Variant B" defaultWeight={0} />)
    const card = container.querySelector('[data-slot="variant-card"]')
    expect(card?.getAttribute("data-selected")).toBe("false")
    const decrease = screen.getByRole("button", { name: "Decrease Variant B weight by 5" })
    expect(decrease.hasAttribute("disabled")).toBe(true)
    expect(decrease.className).toContain("min-h-11")
    expect(decrease.className).toContain("active:scale-[0.92]")
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain("duration-300")
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()

    rerender(<VariantCard name="Variant B" weight={40} selected onSelect={() => undefined} />)
    expect(card?.getAttribute("data-selected")).toBe("true")
    expect(screen.getByText("40% WEIGHT")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Selected" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("example readout follows stepper and select", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Increase Variant B weight by 5" }))
    expect(screen.getByText("LAST CHANGE / WEIGHT=35%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Select variant" }))
    expect(screen.getByText("LAST CHANGE / SELECTED")).toBeTruthy()
  })
})
