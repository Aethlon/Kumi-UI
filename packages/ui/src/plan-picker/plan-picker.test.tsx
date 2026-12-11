import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PlanPicker } from "./plan-picker"

const PLANS = [
  { value: "starter", title: "Starter", price: 0, period: "/ MO", features: ["3 projects"] },
  { value: "pro", title: "Pro", price: 20, period: "/ MO", badge: "POPULAR", features: ["Unlimited"] },
  { value: "team", title: "Team", price: 49, period: "/ MO", disabled: true },
]

afterEach(cleanup)

describe("PlanPicker", () => {
  it("renders a radiogroup with plan prices", () => {
    render(<PlanPicker plans={PLANS} defaultValue="pro" label="Choose a plan" />)
    expect(screen.getByRole("radiogroup", { name: "Choose a plan" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("$20")).toBeTruthy()
    expect(screen.getByText("POPULAR")).toBeTruthy()
  })

  it("selects another plan on click and reports its value", () => {
    const onValueChange = vi.fn()
    render(<PlanPicker plans={PLANS} defaultValue="starter" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(onValueChange).toHaveBeenCalledWith("pro")
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("SELECTED: PRO · $20")).toBeTruthy()
  })

  it("marks the selected card and pops the readout when selection moves", () => {
    render(<PlanPicker plans={PLANS} defaultValue="starter" />)
    const starterCard = screen.getByRole("radio", { name: "Starter" }).closest('[data-slot="plan-picker-card"]') as HTMLElement
    expect(starterCard.getAttribute("data-selected")).toBe("true")
    expect(starterCard.className).toContain("active:scale-[0.99]")
    expect(starterCard.className).toContain("focus-within:ring-3")
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    const proCard = screen.getByRole("radio", { name: "Pro" }).closest('[data-slot="plan-picker-card"]') as HTMLElement
    expect(proCard.getAttribute("data-selected")).toBe("true")
    expect(starterCard.getAttribute("data-selected")).toBeNull()
    const readout = screen.getByText("SELECTED: PRO · $20").closest('[data-slot="plan-picker-readout"]') as HTMLElement
    expect(readout.className).toContain("s02-pop-in")
  })

  it("does not select a disabled plan", () => {
    const onValueChange = vi.fn()
    render(<PlanPicker plans={PLANS} defaultValue="starter" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Team" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
